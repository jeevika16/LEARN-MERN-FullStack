require('dotenv').config()

const express = require('express')
const morgan = require('morgan')
const dns = require('node:dns/promises')
const Note = require('./modals/Note')
const Phone = require('./modals/Phone')
const cors = require('cors')

const app = express()

dns.setServers(['1.1.1.1'])

app.use(express.static('dist'))
app.use(cors())
app.use(express.json())
app.use(morgan(':method :url :status - :response-time ms'))

console.log(process.argv[2])

const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  } else if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }

  next(error)
}

app.get('/', (request, response) => {
  response.send('<h1>Hello World!</h1>')
})
app.get('/api/notes', (request, response) => {
  Note.find().then((note) => {
    response.json(note)
  })
})

app.get('/api/notes/:id', (request, response, next) => {
  Note.findById(request.params.id)
    .then((note) => {
      if (note) {
        response.json(note)
      } else {
        response.status(404).end()
      }
    })

    .catch((error) => next(error))
})

app.delete('/api/notes/:id', (request, response, next) => {
  Note.findByIdAndDelete(request.params.id)
    .then(() => {
      response.status(204).end()
    })
    .catch((error) => next(error))
})

// POST request to create a new note
// const generateId = () => {
//   const maxId = notes.length > 0
//     ? Math.max(...notes.map(n => Number(n.id)))
//     : 0
//   return String(maxId + 1)
// }

app.post('/api/notes', (request, response, next) => {
  const body = request.body

  if (!body.content) {
    return response.status(400).json({ error: 'content missing' })
  }

  const note = new Note({
    content: body.content,
    important: body.important || false,
  })

  note
    .save()
    .then((savedNote) => {
      response.json(savedNote)
    })
    .catch((error) => next(error))
})

app.put('/api/notes/:id', (request, response, next) => {
  const { content, important } = request.body

  Note.findById(request.params.id)
    .then((note) => {
      if (!note) {
        return response.status(404).end()
      }

      note.content = content
      note.important = important

      return note.save().then((updatedNote) => {
        response.json(updatedNote)
      })
    })
    .catch((error) => next(error))
})

app.get('/api/persons', (request, response) => {
  Phone.find().then((result) => response.json(result))
})
app.get('/info', async (request, response) => {
  const phoneEntries = await Phone.find()
  console.log({ phoneEntries })
  response.send(
    '<p> Phoneboo has info of ' +
      phoneEntries?.length +
      ' persons' +
      '<p>' +
      new Date() +
      '<p>',
  )
})

app.get('/api/persons/:id', async (request, response) => {
  const id = request.params.id

  const person = await Phone.findById(id)

  if (!person) {
    response.status(404).end()
  }

  response.json(person)
})

// app.delete('/api/persons/:id', (request, response) => {
//   const id = request.params.id
//   console.log({ id })
//   const person = phoneEntries.map((x) => x.id).includes(id)
//     ? phoneEntries.filter((per) => per.id !== id)
//     : []

//   console.log({ person })
//   if (person.length > 0) {
//     response.json(person)
//   } else {
//     response.status(404).end()
//   }
// })

app.post('/api/persons', (request, response) => {
  const body = request.body

  const content = {
    id: Math.floor(Math.random() * 2000),
    name: body.name,
    number: body.number,
  }

  let newPhoneBook = Phone.insertOne(content)

  // const isUniqueName = Phone.map((person)=> person.name).includes(body.name)
  // if(!body.name || !body.number){
  //     response.status(404).json({
  //         error: "name or number is missing"
  //     })
  // }else if(isUniqueName){
  //     return response.status(404).json({
  //         error: "name must be unique"
  //     })
  // }else{
  //     response.json(newPhoneBook)
  //   }

  response.json(newPhoneBook)

  // console.log({isUniqueName})
})

app.put('/api/persons/:id', async (request, response, next) => {
  try {
    const { name, number } = request.body

    const updatedPerson = await Phone.findByIdAndUpdate(
      request.params.id,
      { name, number },
      { new: true, runValidators: true, context: 'query' },
    )

    if (updatedPerson) {
      response.json(updatedPerson)
    } else {
      response.status(404).end()
    }
  } catch (error) {
    next(error)
  }
})

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)
app.use(errorHandler)
const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

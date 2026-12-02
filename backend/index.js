require('dotenv').config()

const express = require('express')
const morgan = require('morgan')
const dns = require("node:dns/promises");
const mongoose = require('mongoose')
const Note = require('./modals/Note')

const app = express()

dns.setServers(["1.1.1.1"]);

app.use(express.json())
app.use(morgan(':method :url :status - :response-time ms'))
app.use(express.static('dist'))


const password = process.argv[2]
console.log(process.argv[2])



app.get('/', (request,response)=>{
    response.send('<h1>Hello World!</h1>')
})
app.get('/api/notes', (request,response)=>{
    Note.find().then(note =>{
          response.json(note)
    })
})

app.get('/api/notes/:id', (request, response) => {
  console.log( "type",typeof request.params.id)
  Note.findById(request.params.id).then(note => {
    response.json(note)
  })
})

app.delete('/api/notes/:id', (request, response) => {
  const id = request.params.id
  notes = notes.filter(note => note.id !== id)

  response.status(204).end()
})

// POST request to create a new note
const generateId = () => {
  const maxId = notes.length > 0
    ? Math.max(...notes.map(n => Number(n.id)))
    : 0
  return String(maxId + 1)
}

app.post('/api/notes', (request, response) => {
  const body = request.body

  if (!body.content) {
    return response.status(400).json({ error: 'content missing' })
  }

  const note = new Note({
    content: body.content,
    important: body.important || false,
  })

  note.save().then(savedNote => {
    response.json(savedNote)
  })
})





app.get('/api/persons',(request,response)=>{
    response.json(phoneEntries)
})
app.get('/info',(request,response)=>{
    response.send("<p> Phoneboo has info of " + phoneEntries?.length + " persons" + "<p>" + new Date() + "<p>")
})

app.get("/api/persons/:id",(request, response)=>{
    const id = request.params.id

    const person = phoneEntries.find((per)=> per.id === id)

    if(!person){
        response.status(404).end()
    }

    response.json(person)
})

app.delete("/api/persons/:id",(request, response)=>{
    const id = request.params.id
    console.log({id})
      const person =  phoneEntries.map((x)=>x.id).includes(id) ?   
    phoneEntries.filter((per)=>        
           per.id !== id            
    ) : []

    console.log({person})
    if(person.length > 0){
        response.json(person)
    }else{
        response.status(404).end()
    }
})

app.post("/api/persons",(request,response)=>{
    const body = request.body

    const content = {    "id": Math.floor(Math.random() * 2000),    "name": body.name,    "number": body.number}


    let newPhoneBook = phoneEntries.concat(content)

    const isUniqueName = phoneEntries.map((person)=> person.name).includes(body.name)
    if(!body.name || !body.number){
        response.status(404).json({
            error: "name or number is missing"
        })
    }else if(isUniqueName){
        return response.status(404).json({
            error: "name must be unique"
        })
    }else{
        response.json(newPhoneBook)
    }


    console.log({isUniqueName})

   
})

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)
const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

const blogRoutes = require('express').Router()
const jwt = require('jsonwebtoken')
const Blog = require('../modals/Blog')
const User = require('../modals/User')

const getTokenFrom = request => {
  const authorization = request.get('authorization')
  if (authorization && authorization.startsWith('Bearer ')) {
    return authorization.replace('Bearer ', '')
  }
  return null
}

blogRoutes.get('/', (request, response) => {
  Blog.find({}).then((blogs) => {
    response.json(blogs)
  })
})

blogRoutes.post('/', async(request, response) => {

  const decodedToken = jwt.verify(getTokenFrom(request), process.env.SECRET)

  if (!decodedToken.id) {
    return response.status(401).json({ error: 'token invalid' })
  }
  const user = await User.findById(decodedToken.id)
  console.log({ user })
  let blog = new Blog({ ...request.body,user })

  console.log({ blog })
  const savedBlog = await blog.save()
  user.notes = user.notes.concat(savedBlog._id)
  await user.save().then((result) => {
    response.status(201).json(result)
  })


  // blog.save().then((result) => {
  //   response.status(201).json(result)
  // })
})

module.exports = blogRoutes

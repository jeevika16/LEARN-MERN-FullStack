// eslint-disable-next-line no-unused-vars
const dummy = (blogs) => {
  return 1
}

const blogs = [
  {
    title: 'blog1',
    likes: 3,
  },
  {
    title: 'blog2',
    likes: 6,
  },
  {
    title: 'blog3',
    likes: 1,
  },
]

const totalLikes = (blogs) => {
  const finalData = blogs?.length > 0 ? blogs.reduce((acc, blog) => acc + blog.likes, 0) :0
  console.log({ finalData })
  return finalData
}

totalLikes(blogs)

module.exports = {
  dummy,
  totalLikes,
}

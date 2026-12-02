const dns = require("node:dns/promises");
const mongoose = require('mongoose')
dns.setServers(["1.1.1.1"]);

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = process.argv[2]
const name = process.argv[3]
const number = process.argv[4]

const url = `mongodb+srv://jeevika:${password}@cluster0.qm084gj.mongodb.net/mern-stack?retryWrites=true&w=majority&appName=Cluster0`

mongoose.set('strictQuery',false)

// the object { family: 4 } we specify that the connection should always use IPv4
mongoose.connect(url, { family: 4 }) 

const noteSchema = new mongoose.Schema({
   name: String, 
   number: Number
})

const Phone = mongoose.model('phone', noteSchema)

const phone = new Phone({
    name : name,
    number: number
})

// phone.save().then(result =>{
//     console.log(`${name}'s data saved`)
//      mongoose.connection.close()
// })
if(process.argv.length === 3){
    console.log("Phone book")
    Phone.find().then(result =>{
        result.forEach((phone)=> console.log(`${phone.name} ${phone.number}`))
         mongoose.connection.close()
    })
}








// Note.find({important:false}).then(result => {
//   result.forEach(note => {
//     console.log(note)
//   })
//   mongoose.connection.close()
// })
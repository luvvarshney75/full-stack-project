const mongoose = require('mongoose');

require('dotenv').config()

const mongourI=process.env.MONGO_URI
// console.log(process.env.MONGO_URI);

async function connectToMongo() {
 await mongoose.connect(mongourI);

 console.log("connected to db ")
}
 
module.exports =connectToMongo;
  
// const Schema = mongoose.Schema;
// const ObjectId = Schema.ObjectId;

// const BlogPost = new Schema({
//   author: ObjectId,
//   title: String,
//   body: String,
//   date: Date
// });

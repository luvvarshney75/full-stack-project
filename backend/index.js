const connectToMongo = require("./db")
const app=require("./app")


app.listen(3000, () => {
  console.log("server is running")
})

connectToMongo();
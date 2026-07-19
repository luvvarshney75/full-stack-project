const express = require('express');

const app = express()
app.use(express.json())
//available routes 
app.use('/api/auth',require('./routes/auth'))
app.use('/api/notes',require('./routes/notes'))
 



module.exports=app; 
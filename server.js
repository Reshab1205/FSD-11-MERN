const express = require('express')
const mongoose = require('mongoose')

const db = require('./middlewares/dB')
const userRoutes = require('./routes/userRoutes')

const app = express()
const PORT = 3040

app.use(express.json())
db()

app.use('/user', userRoutes)


app.get('/', (req,res) => {
    res.send('Hello World')
})




app.listen(PORT, () => {
    console.log(`Server started on ${PORT}`)
})
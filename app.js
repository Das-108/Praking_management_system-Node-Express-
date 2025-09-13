// package Imports
const express = require('express')
const app = express()
require('dotenv').config()
const vechiles = require('./routes/routes')
const connectDB = require('./db/connect')
const auth = require('./models/auth')
// const controller = require('./controllers/controller')

//middleware
app.use(express.static('./public'))
app.use(express.json())


//routes
app.use('/api/v1/vechiles', vechiles)
app.use('/api/v1/auth/',auth)

const port = 3000

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI)
        app.listen(port, () => {
            console.log(`The port is listening on ${port}`)
        })
    } catch (error) {
        console.log(error)
    }
}
start()
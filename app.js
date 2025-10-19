require('dotenv').config()

const express = require('express')

const app = express()

app.use(express.json())

const budget = require('./routes/v1/budget/budget')

app.use('/api/v1/budget', budget)

//logger
global.logger = require("./services/logger");

const PORT = process.env.port || 8080
app.listen(PORT, () => {
    console.log(`Listening to port : ${PORT}`)
})
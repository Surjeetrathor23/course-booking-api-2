const express = require('express')

const app = express() //method
const dotenv = require('dotenv');
dotenv.config()
const web = require('')

const connectDB = require('./db/ConnectDB')



connectDB()


app.use('/api',web)

app.listen(process.env.PORT,() => {
    console.log(`SERVER START ON PORT ${process.env.PORT}`)
})
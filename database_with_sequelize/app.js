const express = require('express')

const app = express();
const database = require('./database')
const port = 8080;

const connectDB = async () => {
  try {
    await database.authenticate();
    console.log('Connection has been established')
  } catch (error) {
    console.error('Unable to connect to the database.')
  }
}

connectDB();
app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})
const express = require('express')
const connectDB = require('./config/mongoose')
const router = require('./routes/AuthRoute')
const App = express()
App.use (express.json());
App.use('/user/api',router)
connectDB()
const PORT = 5000

App.listen(PORT,() => console.log(`server is running on https://localhost:${PORT}`))

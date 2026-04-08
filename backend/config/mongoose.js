const mongoose = require('mongoose')

const connectDB = async() => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/stock")
        console.log('Database is connected')
    } catch (error) {
        console.error("db is not connected", error)
    }
} 
module.exports = connectDB  
    



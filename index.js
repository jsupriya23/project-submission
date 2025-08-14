const express = require('express');
const dotenv=require('dotenv')
dotenv.config();
const app = express();
const port=process.env.port 
app.use(express.json()) //middlewarew
const mongoose=require('mongoose')
const finaldata=require()


async function connection(){
    await mongoose.connect('mongodb://localhost:27017/products')
}
//step-2 create a schema
const productsschema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    qty:{
        type:Number,
        required:true,
    },
    expirydate:{
        type:Date,
        required:true
    }
})
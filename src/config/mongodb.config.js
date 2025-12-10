const mongoose = require('mongoose');
const { MongoDb } = require('./config');

(async()=>{
    try{
        await mongoose.connect(MongoDb.MongoUrl, {
            dbName: MongoDb.DbName,
            autoCreate: true,
            autoIndex: true
        })
        console.log("********************MongoDB connected Successful********************");
    }catch(exception){
        console.log("Error connecting mongoDB ", exception);
        process.exit(1);
    }
}) ();
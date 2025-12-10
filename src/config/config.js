require('dotenv').config();



const MongoDb = {
    MongoUrl: process.env.MONGODB_URL,
    DbName: process.env.DB_NAME
}

const AppConfig = {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
}


module.exports = {
    MongoDb,
    AppConfig
}
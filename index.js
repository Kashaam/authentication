const http = require('http');
const app = require('./src/config/express.config');

const server = http.createServer(app);

const PORT = 4000;
const HOST = "127.0.0.1";

server.listen(PORT, HOST, (err)=>{
    if(!err){
        console.log("Your server is running at PORT: ", PORT);
        console.log("Press CTRL+C to discontinue Server");
    }
})
const http = require('http');

const server = http.createServer();

const PORT = 4000;
const HOST = "127.0.0.1";

server.listen(PORT, HOST, (err)=>{
    if(!err){
        console.log("Your server is running at PORT: ", PORT);
        console.log("Press CTRL+C to discontinue Server");
    }
})
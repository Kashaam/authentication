const express = require('express');
const router = require('./router.config');
require('./mongodb.config');

const app = express();

app.use(express.json({
    limit:"10mb"
}));

app.use(express.urlencoded);

app.use("/api/v1", router);




// for ervery error routing
app.use('/', (req, res, next)=>{
    res.json({
        message: "Error routing",
        status: "ROUT_NOT_FOUND"
    })
})
app.use((err, req, res, next)=>{
    let code = err.code || 500;
    let message = err.message || "Internal server error....";
    let status = err.status || "SERVER_ERROR";
    let detail = err.detail || null;

    res.statsu(code).json({
        error: detail,
        message: message,
        status: status,
        options: null,
    })
})

module.exports = app;

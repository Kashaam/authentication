const authRouter = require('express').Router();

authRouter.post('/register', (req, res, next)=>{
    res.json({
        data: null,
        message: "User registered successfully",
        status: "USER_REGISTRATION"
    })
})



module.exports = authRouter;
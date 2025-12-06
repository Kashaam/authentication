const authRouter = require('../module/auth/auth.router');

const router = require('express').Router();

router.get('/health', (req, res, next)=>{
    res.json({
        data: null,
        message: "Server is running fine",
        status: "HEALTHY_SERVER",
    })
})

router.use('/auth', authRouter);

module.exports = router;
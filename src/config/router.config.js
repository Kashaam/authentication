const router = require('express').Router();

router.get('/health', (req, res, next)=>{
    res.json({
        data: null,
        message: "Server is running fine",
        status: "HEALTHY_SERVER",
    })
})



module.exports = router;
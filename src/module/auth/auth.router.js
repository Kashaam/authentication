const bodyValidator = require('../../middlewares/body-validator.middleware');
const AuthCtrl = require('./auth.controller');

const authRouter = require('express').Router();

authRouter.post('/register', bodyValidator(), AuthCtrl.register);



module.exports = authRouter;
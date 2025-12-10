const bcrypt = require('bcryptjs');
const { randomStringGenerator } = require('../../utilities/helper');
const AuthSvc = require('./auth.service');

class AuthController {
    async register(req, res, next){
        try{
            const data = await AuthSvc.createTransformUser(req);
            const user = await AuthSvc.registerUser(data);

            
            res.json({
                data: data,
                message: "User Registered Successfully",
                status: "USER_REGISTERED_SUCCESS",
                options: null
            })

        }catch(exception){
            next(exception);
        }
    }
}


const AuthCtrl = new AuthController();
module.exports = AuthCtrl;
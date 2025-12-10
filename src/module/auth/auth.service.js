const { randomStringGenerator } = require("../../utilities/helper");
const bcrypt = require('bcryptjs');
const { Status } = require("../../config/constant.config");
const UserModel = require("../user/user.model");

class AuthService {
    createTransformUser(req){
        try{
            const data = req.body;
            const file = req.file;

            if(file){
            }


            data.password = bcrypt.hashSync(data.password, 12);
            data.status = Status.INACTIVE;
            data.aactivationToken = randomStringGenerator(100);

            const {confirmPassword, ...mappedData} = data;
            return mappedData;
        }catch(exception){
            throw exception;
        }
    }

    registerUser = async(data) =>{
        try{
            // in user model
            const response = new UserModel(data);
            return await response.save();
        }catch(exception){
            throw exception;
        }
    }
}

const AuthSvc = new AuthService();
module.exports = AuthSvc;
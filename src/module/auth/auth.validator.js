const Joi = require('joi');  // need to install joi

const EmailDTO = Joi.string().emil().required();
const PhoneDTO = Joi.string().regex(/^(\+977[- ]?)?((98|97)\d{8}|0\d{1,2}[- ]?\d{6,7})$/).allow(null, '').optional().default(null);
const PasswordDTO = Joi.string().required();

const RegisterDTO = Joi.object({
    name: Joi.string().min(2).max(50).required(),
    email: EmailDTO,
    password: Joi.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[!"#$%&'-^¥@*+<>?]).{8,25}$/).required(),
    confirmPassword: Joi.string().equal(Joi.ref("password")).required(),
    phone: PhoneDTO,
    role: Joi.string().regex(/^(admin|seller|customer)$/i).defaulet("customer"),
    image: Joi.string().allow(null, "").optional().default(null),
    gender: Joi.string().regex(/^(male|female|others)$/i).allow(null, "").optional(),
    address: {
        billingAddress: Joi.string().max(100),
        shippingAddress: Joi.string().max(100),
    },

})


const LoginDTO = {
    email: EmailDTO,
    password: PasswordDTO,
}

module.exports = {
    RegisterDTO,

}
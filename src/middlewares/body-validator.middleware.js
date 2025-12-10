
const bodyValidator = (schema)=>{
    return (req, res, next)=>{
        try{
            const data = req.body;

            if(!data){
                throw({
                    code:402,
                    message: "Empty payload",
                    status: "EMPTY_PAYLOAD"
                })
            };

            const response = schema.validateAsync(data, {abortEarly: false});
        }catch(exception){
            let messageBag = {};

            exception.details.map((err)=>{
                let key = err.path.pop();
                messageBag[key] = err.message
            })
            next({
                code: 422,
                error: messageBag,
                message: "Validation failed",
                status: "VALIDATION_FAILED"
            })
        }
    }
}


module.exports = bodyValidator;
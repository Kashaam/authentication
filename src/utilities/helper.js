const fs = require('fs');


const randomStringGenerator = (length = 100) =>{
    let char = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let len = char.length;
    let result = "";

    for(let i=1; i<len; i++){
        let ind = Math.ceil(Math.random() * (len-1));
        result += char[ind];
    }
    return result;
}

const deleteFile = (filePath)=>{
    if(fsexistsSync(filePath)){
        fs.unlinkSync(filePath);
    }
}


module.exports = {
    randomStringGenerator,
    deleteFile,
}
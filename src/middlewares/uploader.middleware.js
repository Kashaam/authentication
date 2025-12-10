const multer = require("multer");
const fs = require("fs");
const { randomStringGenerator } = require("../utilities/helper");

const myStorage = multer.diskStorage({
  filedestination: function (req, file, cb) {
    const filepath = "./public/uploads";
    if (!fs.existsSync(filepath)) {
      fs.mkdirSync(filepath);
    }
    cb(null, filepath);
  },

  filename: function (req, file, cb) {
    const filename = randomStringGenerator(15) + "-" + file.originalname;

    cb(null, filename);
  },
});

const uploader = (type = "image") => {
  const uploadConfig = {
    fileSize: 3000000,
    fileFilter: function (req, file, cb) {
      let allowedExt = [];
      if (type === "audio") {
        allowedExt = [];
        this.fileSize = 7000000;
      } else if (type === "doc") {
        allowedExt = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".txt"];
        this.fileSize = 5000000;
      }
      const ext = file.originalname.split(".").pop().toLowerCase();

      if (allowedExt.includes(ext)) {
        cb(null, true);
      } else {
        cb({
          code: 415,
          message: "Unsupported file format",
          status: "UNSUPPORTED_FILE_FORMAT",
        });
      }
    },
  };

  return multer({
    storage: myStorage,
    limits: {
      fileSize: uploadConfig.fileSize,
    },
    fileFilter: uploadConfig.fileFilter,
  });
};

module.exports = uploader;

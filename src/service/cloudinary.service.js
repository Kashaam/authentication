const { AppConfig } = require("../config/config");
const { deleteFile } = require("../utilities/helper");
const cloudinary = require("cloudinary").v2;

class CloudinaryService {
  constructor() {
    cloudinary.config({
      cloud_name: AppConfig.cloud_name,
      api_key: AppConfig.api_key,
      api_secret: AppConfig.api_secret,
    });
  }

  fileUpload = async (filepath, dir = "/") => {
    try {
      const response = await cloudinary.uploader.upload(filepath, {
        folder: "authentication" + dir,
        unique_filename: true,
        resource_type: "auto",
      });

      deleteFile(filepath);

      const optimizedUrl = cloudinary.url(response.public_id, {
        transformation: [
          { width: 500, crop: "fill" },
          { quality: "auto", fetch_format: "auto" },
        ],
      });


      return {
        publicId: public_id,
        optimizedUrl: optimizedUrl,
        secureUrl: secure_url
      }
    } catch (exception) {
      throw {
        code: 422,
        message: "File upload failed",
        status: "FILE_UPLOAD_FAILED",
      };
    }
  };
}


const cloudinarySvc = new CloudinaryService();
module.exports = cloudinarySvc;
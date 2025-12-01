const AWS = require("aws-sdk");
const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
});

exports.uploadBuffer = (buffer, key, contentType="application/octet-stream") => {
  const params = {
    Bucket: process.env.S3_BUCKET,
    Key: key,
    Body: buffer,
    ContentType: contentType
  };
  return s3.upload(params).promise();
};

exports.getSignedUrl = (key, expires = 60) => {
  const params = { Bucket: process.env.S3_BUCKET, Key: key, Expires: expires };
  return s3.getSignedUrlPromise("getObject", params);
};

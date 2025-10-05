const AWS = require('aws-sdk');
const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
});

exports.uploadBuffer = async (buffer, key, contentType) => {
  const params = { Bucket: process.env.AWS_S3_BUCKET, Key: key, Body: buffer, ContentType: contentType };
  const r = await s3.upload(params).promise();
  return r;
};

exports.getSignedUrl = (key, expires = 60*5) => {
  return s3.getSignedUrl('getObject', { Bucket: process.env.AWS_S3_BUCKET, Key: key, Expires: expires });
};

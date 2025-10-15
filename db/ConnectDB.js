const mongoose = require('mongoose');

const connectDB = async () => {
    return mongoose.connect(process.env.MONGODB_URL)

    .then(() => {
        console.log("database connect successful");
    })
    .catch((error) => {
        console.log(error);
    });
};
module.exports = connectDB;
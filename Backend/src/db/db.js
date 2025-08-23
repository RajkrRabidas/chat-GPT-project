const mongoose = require("mongoose")

function connectToDB(){
    mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error);
    });
}

module.exports = connectToDB;

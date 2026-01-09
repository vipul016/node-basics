const mongoose = require('mongoose');

const connectToDB = async () => {
    try{    
        await mongoose.connect(process.env.MONGO_URI);
        console.log("database Connected Successfully!");
    }catch(e){
        console.log("Error connecting to Mongodb ",e);
        process.exit(1);
    }
}
module.exports = connectToDB;
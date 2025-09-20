const mongoose = require("mongoose");

const url = "mongodb+srv://mcjollyngajiprince:rWc1kQlP0qKWPJuH@cluster456.1bpnuoi.mongodb.net/credron?retryWrites=true&w=majority&appName=Cluster456";

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(url);
        console.log("MongoDB connected successfully", 
            connect.connection.host,
            connect.connection.name
        );

    } catch (err) {
        console.log("MONGODB connection failed", err)
        process.exit(1)
    }
}

module.exports = connectDB;
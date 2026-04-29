const mongoose = require("mongoose");

const RequestSchema = new mongoose.Schema({
    department: String,
    requestType: String,
    description: String,
    status: {
        type: String,
        default: "Pending"
    }
});

module.exports = mongoose.model("Request", RequestSchema);
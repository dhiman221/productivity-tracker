const mongoose = require("mongoose");

const TimeLogSchema = new mongoose.Schema({
    site: String,
    duration: Number,
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("TimeLog", TimeLogSchema);

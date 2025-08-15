const express = require("express");
const router = express.Router();
const TimeLog = require("../models/TimeLog");

router.post("/", async (req, res) => {
    const { site, duration } = req.body;
    const log = new TimeLog({ site, duration });
    await log.save();
    res.status(201).json({ message: "Log saved" });
});

router.get("/", async (req, res) => {
    const logs = await TimeLog.find();
    res.json(logs);
});

module.exports = router;

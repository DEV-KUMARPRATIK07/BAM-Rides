const express = require("express");

const app = express();

const PORT = 5000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "BAM Rides Backend is running 🚕"
    });
});

app.listen(PORT, () => {
    console.log(`BAM Rides Backend running on http://localhost:${PORT}`);
});
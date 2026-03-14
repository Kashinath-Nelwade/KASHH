const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.send("hello it is working...owners");
})

module.exports = router;
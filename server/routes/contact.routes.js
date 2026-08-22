const express = require("express");

const {
    sendContactMessage
} = require("../controllers/contact.controller");


const router = express.Router();


// ==============================
// Contact Form
// ==============================

router.post(
    "/",
    sendContactMessage
);


module.exports = router;
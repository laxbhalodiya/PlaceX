require("dotenv").config();

const sendEmail = require("./utils/email");

const testEmail = async () => {
    try {
        await sendEmail(
            process.env.EMAIL_USER,
            "PlaceX Email Test",
            "Hello! This is a test email from the PlaceX project."
        );

        console.log("Test email completed.");
    } catch (error) {
        console.error("Test email failed:", error.message);
    }
};

testEmail();
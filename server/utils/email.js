const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },

    tls: {
        rejectUnauthorized: false
    }
});


const sendEmail = async (to, subject, html) => {

    try {

        await transporter.sendMail({

            from: process.env.EMAIL_USER,

            to: to,

            subject: subject,

            // Send email as HTML
            html: html

        });

        console.log(
            "Email sent successfully to:",
            to
        );

    } catch (error) {

        console.error(
            "Email sending failed:",
            error
        );

        throw error;
    }

};


module.exports = sendEmail;
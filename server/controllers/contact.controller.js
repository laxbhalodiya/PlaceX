const sendEmail = require("../utils/email");


// ==============================
// Send Contact Message
// ==============================

const sendContactMessage = async (req, res) => {

    try {

        const {
            name,
            email,
            subject,
            message
        } = req.body;


        // ==============================
        // Required Fields
        // ==============================

        if (
            !name ||
            !email ||
            !subject ||
            !message
        ) {

            return res.status(400).json({

                message:
                    "Name, email, subject and message are required"

            });

        }


        // ==============================
        // Clean Data
        // ==============================

        const cleanName = name.trim();

        const cleanEmail = email.trim();

        const cleanSubject = subject.trim();

        const cleanMessage = message.trim();


        // ==============================
        // Check Empty Values
        // ==============================

        if (
            !cleanName ||
            !cleanEmail ||
            !cleanSubject ||
            !cleanMessage
        ) {

            return res.status(400).json({

                message:
                    "All fields are required"

            });

        }


        // ==============================
        // Validate Email
        // ==============================

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailRegex.test(cleanEmail)) {

            return res.status(400).json({

                message:
                    "Please enter a valid email address"

            });

        }


        // ==============================
        // Validate Message Length
        // ==============================

        if (cleanMessage.length > 1000) {

            return res.status(400).json({

                message:
                    "Message cannot exceed 1000 characters"

            });

        }


        // ==============================
        // Email Content
        // ==============================

        const emailText = `

New Contact Message - PlaceX

--------------------------------

Name:
${cleanName}

Email:
${cleanEmail}

Subject:
${cleanSubject}

Message:
${cleanMessage}

--------------------------------

This message was sent through the PlaceX Contact Us form.

`;


        // ==============================
        // Send Email
        // ==============================

        // Build HTML for email
        const emailHtml = `
            <h2>New Contact Message - PlaceX</h2>
            <p><strong>Name:</strong> ${cleanName}</p>
            <p><strong>Email:</strong> ${cleanEmail}</p>
            <p><strong>Subject:</strong> ${cleanSubject}</p>
            <p><strong>Message:</strong></p>
            <p>${cleanMessage}</p>
            <hr/>
            <p>This message was sent through the PlaceX Contact Us form.</p>
        `;

        await sendEmail(
            process.env.EMAIL_USER,
            `PlaceX Contact: ${cleanSubject}`,
            emailHtml
        );


        // ==============================
        // Success Response
        // ==============================

        res.status(200).json({

            message:
                "Your message has been sent successfully!"

        });


    } catch (error) {

        console.error(
            "Contact form error:",
            error
        );


        res.status(500).json({

            message:
                "Failed to send your message. Please try again later."

        });

    }

};


module.exports = {
    sendContactMessage
};
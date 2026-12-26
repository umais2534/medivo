const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
    service: 'Gmail', 
    auth: {
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASS
    }
});

const sendEmail = (emailData) => {
    const mailOptions = {
        from: process.env.EMAIL_USER, 
        to: process.env.EMAIL_USER, 
        replyTo: emailData.email, 
        subject: 'New Message from Contact Form',
        text: `Name: ${emailData.firstName} ${emailData.lastName}\nEmail: ${emailData.email}\nPhone Number: ${emailData.phone}\nMessage: ${emailData.message}`,
    };

    return transporter.sendMail(mailOptions).catch((error) => {
        console.error('Error sending email:', error);
        throw error;
    });
};

module.exports = sendEmail;

require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');  
const sendEmail = require('./Controller/mailer');


const app = express();
app.use(cors()); 
app.use(bodyParser.json());

app.post('/api/contact', async (req, res) => {
    try {
        await sendEmail(req.body);
        res.status(200).send('Email sent successfully!');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error sending email');
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

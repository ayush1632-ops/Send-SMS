import express from 'express'
import dotenv from 'dotenv'
import twilio from "twilio"
const app = express()
const port = 3000

dotenv.config()


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');


const accsid = process.env.TWILIO_ACCOUNT_SID 
const authtoken = process.env.TWILIO_AUTH_TOKEN
const client = new twilio(accsid,authtoken)




app.post('/send-sms', async (req, res) => {
    const {to,message}= req.body

    try{
        const result = await client.messages.create({
           body : message,
           from : process.env.TWILIO_PHONE_NUMBER,
           to : to
        })

        res.status(200).json({
            sid: result.sid,
            message: 'SMS send succesfully'
        })
        
    }catch(error){
        res.status(500).json({
            message: 'SMS sending Failed!!',
            error: error.message
        })


    }
});










app.get('/', (req, res) => {
    res.render('smsproj');
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

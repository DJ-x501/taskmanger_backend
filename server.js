const express = require('express');
const app = express();
require('dotenv').config();
const {connectDB} = require('./src/config/database');
const router = require('./src/routes/index');
const cors = require('cors');

app.use(cors());


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const port = process.env.PORT;

app.use("/api",router)


app.listen(port, async function(){
    await connectDB()
    console.log(`Server is running on port ${port}`);
})
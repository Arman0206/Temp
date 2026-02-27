require("dotenv").config();
const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const path = require('path');


const cors = require("cors");
const dataRouter = require("./routes/dataRouter")
app.use(cors({
    origin: process.env.CLIENT_SIDE_PORT,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/data", dataRouter);
app.listen(process.env.PORT,()=>{
    console.log("running", process.env.CLIENT_SIDE_PORT)
});
require("dotenv").config();


const express = require('express');
const path = require('path');

const app = express();
const port = process.env.port;

app.use(express.json()); //parses Json authomatically

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date()}`);
    next();
});


app.get("/search", (req, res) => {
    const id= req.query.id;
    console.log(id);
    res.send(id);   
});

app.get('/', (res, req) => {
    res.send('hello');
});


app.listen(port,() => {
    console.log (`Example app listening on port ${port}`);
});

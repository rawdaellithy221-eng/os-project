const express =require('express');

//init app 

const port=4000;
const app= express();

app.get('/', (req, res )=> res.send ('<h1>Hello from here this is a test for running hi </h1>'));

app.listen(port, ()=> console.log(`app is up and running on port: ${port}`));
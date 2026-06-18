const express = require('express');
const app = express(); // create express app

app.use('/',(req,res) =>{
    res.send('Hello From the dashboard');
} )
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
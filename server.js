//port config
const port = 3001;
const name = "Kaveesha";
const id = 33798;
//express config
const exp = require('express');
//config the server application 
const app = exp();

//old way
//app.listen(port, function(){
//    console.log("${port}");
//})

//my day
app.listen(port,()=>{
    console.log(`Server Started At Port: ${port}. \n Enter Ctrl+C to stop the server.`);
    console.log(`Name: ${name}\nID: ${id}`);
});

//new day
//app.listen(port);
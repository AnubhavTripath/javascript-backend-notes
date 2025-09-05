// to setup the package.json we have to write npm init in terminal 

const express = require('express')

const app = express()
const PORT = 4000

app.get('/' , (req , res) => {
    console.log("you are on home")
})

app.get('/twitter', (req , res)=> {
    console.log("you are in twitter");
    
})


app.listen(PORT , ()=> {
    console.log("app is running on port number" + PORT);
    
})
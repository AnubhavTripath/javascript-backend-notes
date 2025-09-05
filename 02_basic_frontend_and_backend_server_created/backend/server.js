import express from "express"

const app = express()
const PORT = 8000;

// app.get('/' , (req , res)=>{
//     res.send('you are on home route')
// })


app.get('/api/jokes' , (req ,res)=>{
    const jokes = [
        {
            id: 1,
            joke: "hans re halkat"
        },
        {
            id: 2,
            joke: "mai kabhi jhuth nhi bolta"
        },
        {
            id:3,
            joke: "sarkaar bhout achhi hai"
        }
    ]
    res.send(jokes)
})

app.listen(PORT, ()=>{
    console.log(`running on http://localhost:${PORT}`);
    
})
import './App.css'
import { useState , useEffect} from 'react'
import axios from 'axios'

type jokes = {
  id: number,
  joke : string
}

function App() {
  const [jokes , setJokes] = useState<jokes[] | []>([])

  useEffect(()=>{
    axios.get("/api/jokes")
    .then((response)=> (
      setJokes(response.data)
    ))
    .catch((error)=> (
      console.log(error)
    ))
  })

  return (
    <>
      <div>
        <h2>Jokes are here</h2>

        {jokes.map((joke)=>(
          <div key={joke.id} className='p-2 border m-2'>
              <p>{joke.joke}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default App

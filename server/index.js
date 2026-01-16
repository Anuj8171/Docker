import express from 'express'
import cors from 'cors'

const app = express()

app.use(cors(
    {
        // 
        origin: '*',
        credentials: true
    }
))
app.use(express.json()) 


app.get('/api/message', (req, res) => {
  res.send('Hello from the server!')
})

const PORT = 4000
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
const express = require("express")
const jwt = require("jsonwebtoken")

const app = express()
app.use(express.json())
app.use(express.static("public"))

const SECRET = "secretkey"

app.post("/login", (req, res) => {
  const { username } = req.body

  const token = jwt.sign({ username }, SECRET)

  res.json({ token })
})

app.get("/api/data", (req, res) => {
  const token = req.headers.authorization

  try {
    const decoded = jwt.verify(token, SECRET)
    res.json({ message: "Hello " + decoded.username })
  } catch {
    res.status(401).json({ error: "Unauthorized" })
  }
})

app.listen(3000, () => {
  console.log("Server running")
})

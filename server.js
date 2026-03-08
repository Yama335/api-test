const express = require("express")
const sqlite3 = require("sqlite3").verbose()

const app = express()

app.use(express.json())
app.use(express.static("public"))

const db = new sqlite3.Database("todo.db")

// テーブル作成
db.run(`
CREATE TABLE IF NOT EXISTS tasks (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 title TEXT,
 done INTEGER
)
`)


// タスク取得
app.get("/tasks", (req, res) => {
  db.all("SELECT * FROM tasks", [], (err, rows) => {
    if (err) {
      res.status(500).send(err)
      return
    }
    res.json(rows)
  })
})


// タスク追加
app.post("/tasks", (req, res) => {

  const title = req.body.title

  db.run(
    "INSERT INTO tasks(title, done) VALUES(?,0)",
    [title],
    function(err){
      if(err){
        res.status(500).send(err)
        return
      }

      res.json({
        id: this.lastID,
        title: title,
        done: 0
      })
    }
  )

})


// タスク更新
app.put("/tasks/:id", (req,res)=>{

  const id = req.params.id
  const done = req.body.done

  db.run(
    "UPDATE tasks SET done=? WHERE id=?",
    [done,id],
    function(err){
      if(err){
        res.status(500).send(err)
        return
      }

      res.json({updated:true})
    }
  )

})


// タスク削除
app.delete("/tasks/:id",(req,res)=>{

  const id = req.params.id

  db.run(
    "DELETE FROM tasks WHERE id=?",
    [id],
    function(err){

      if(err){
        res.status(500).send(err)
        return
      }

      res.json({deleted:true})

    }
  )

})


app.listen(3000,()=>{
  console.log("TODO API running")
})
const express = require('express')
const cors = require('cors');
const app = express()
const port = 3000

let arr=[  
  {"name":"Raj","id":"1"},
]
 
app.use(cors());

app.use(express.json());

// Route and Controller for READ
app.get('/read', (req, res) => {
  res.send(arr);
})


// ROUTE and CONTROLLER for  CREATE
app.post('/create',(req,res)=>{
  let temp=req.body;
  arr.push(temp);
  res.json(arr);
});

// ROUTE and CONTROLLER for UPDATE
app.put('/put/:id',(req,res)=>{
  const id=parseInt(req.params.id);
  // console.log(id);
  const uname=req.body.name;

  // const user=arr.find((e)=>{
  //      e.id==id
  // })
  let user = arr.find((u)=> u.id==id);
  if(!user){
    res.status(404).send("Something mishap happened in put")
  }
  user.name=uname;
  res.json(user);
}) 


app.delete('/delete/:id',(req,res)=>{
  let id=parseInt(req.params.id)
  let index=arr.find((e)=> e.id==id);
  if(!index){
    res.status(404).send("Something mishap happened in delete")
  }
  arr.splice(index,1);
  res.send("Delete has been been completed successfully");
})
  
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
const express = require("express");
const chat=require("./models/chats.js")
const app =express();

const path = require("path");
const methodOverride=require("method-override");
app.use(methodOverride("_method"));

const mongoose = require("mongoose");
app.use(express.urlencoded({extended:true}));
const port=8080;

main()
.then(() => { console.log("connection successful"); }) .catch((err) =>{ console.log(err)});

async function main() {  await mongoose.connect("mongodb://127.0.0.1:27017/watsapp") }

app.set("views", path.join(__dirname, "views"));

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname,"public"))); //we are saying express that we are serving out static fils like css and js from this folder
app.get("/", (req, res) =>{ res.send("working root"); });


app.get("/chats",async(req,res)=>{
    let chats= await chat.find();//array
    console.log(chats);
    res.render("index.ejs",{chats});

})

app. listen (port, () => {console.log("app is listening"); }); 
/*let chat1=new chat(
    {
        from:"neha",
        to:"sanjana",
        msg:"exam time table",
        created_at:new Date()
    }
)
chat1.save().then((res)=>{
    console.log(res);
})*/

app.get("/chats/new",(req,res)=>{
    res.render("new.ejs");
});


app.post("/chats",(req,res)=>{
  let {from,to,msg}=req.body;

  let newchat=new chat(
    {
        from:from,
        to:to,
        msg:msg,
        created_at:new Date()
    }
)
newchat.save().then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});

res.redirect("/chats")
});

app.get("/chats/:id/edit",async(req,res)=>{
    let {id}=req.params;
    let foundchat = await chat.findById(id);
    res.render("edit.ejs",{foundchat});
});



app.put("/chats/:id", async (req, res) => {
let {id} = req.params;
let { msg: newMsg} = req.body;
console.log(newMsg);
let updatedChat = await chat.findByIdAndUpdate(
id,
{msg: newMsg },
{ runValidators: true, new: true }
);
console.log(updatedChat);
res.redirect("/chats");});

app.delete("/chats/:id",async(req,res)=>{
    let {id}=req.params;
    let deletedchat=await chat.findByIdAndDelete(id);
    console.log(deletedchat);
    res.redirect("/chats");
})
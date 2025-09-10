const express = require("express");
const chat=require("./models/chats.js")
const app =express();
const ExpressError=require("./ExpressError.js")
const path = require("path");
const methodOverride=require("method-override");
app.use(methodOverride("_method"));

const mongoose = require("mongoose");
app.use(express.urlencoded({extended:true}));
const port=8080;

main()
.then(() => { console.log("connection successful"); }) .catch((err) =>{ console.log(err)});

async function main() {  await mongoose.connect("mongodb://127.0.0.1:27017/fakewatsapp") }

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

/*app.get("/chats/:id", async (req, res) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", { chat });//show here show.ejs actually for now not created 
});*/


app.get("/chats/new",(req,res)=>{
           // throw new ExpressError(401,"cant found "); 

    res.render("new.ejs");
});


app.post("/chats",async(req,res,next)=>{
    try{
  let {from,to,msg}=req.body;

  let newchat=new chat(
    {
        from:from,
        to:to,
        msg:msg,
        created_at:new Date(),
    }
)
 await newchat.save();
res.redirect("/chats");
}
 catch(err){
next(err);

}});

app.get("/chats/:id/edit",async(req,res)=>{
    let {id}=req.params;
    let foundchat = await chat.findById(id);
    res.render("edit.ejs",{foundchat});
});



function asyncwrap(fn) {
  return function (req, res, next) {
    fn(req, res, next).catch(err => next(err));
  }
}


app.get("/chats/:id",asyncwrap( async(req,res,next)=>{
    let {id}=req.params;
    let foundchat = await chat.findById(id);
    if(!foundchat){
        next( new ExpressError(401,"cant found it "));
    }
    res.render("edit.ejs",{foundchat});
}));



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
});
const handleValidationErr = (err) => {
  console.log("Validation error occurred");
    console.log(err.message);

  return err;
};

app.use((err, req, res, next) => {
  console.log(err.name);
  if (err.name === "ValidationError") {
    err = handleValidationErr(err);
  }
  next(err);
});

// Error handling middlewares
app.use((err, req, res, next) => {
let {status=500,message="some thing went wrong"}=err;

  console.log(err);
  res.status(status).send(message);
});


const mongoose = require("mongoose");
main()
.then(() => { console.log("connection successful"); }) .catch((err) =>{ console.log(err)});

async function main() {  await mongoose.connect("mongodb://127.0.0.1:27017/fakewatsapp") }
const chat=require("./models/chats.js")
 chat.insertMany([{
    
        from:"neha",
        to:"sanjana",
        msg:"exam time table",
        created_at:new Date()
 },{
    
        from:"neha",
        to:"sanjana",
        msg:"result",
        created_at:new Date()
 },{
    
        from:"neha",
        to:"sanjana",
        msg:"result",
        created_at:new Date()
 }]).then((res)=>{
    console.log(res);
 })


import express from "express"
import { connectDB } from "./config/db.js"
// import multer from "multer"  
// import {storage} from "./config/multer.js"
// import { usernameController } from "./controller.js"
// import {searchController} from "./controller.js"

// import {userLogin, userSignup} from "./controller.js"

import router from "./route.js"
import { person } from "./models/person.js";
//  const express = require("express");

const app = express();

// defining port number where backend will run

const PORT = 3000

await connectDB()

app.get("/", (req,res)=>{
    res.send("Hello Zee")
})

app.post("/person", express.json(), (req, res) => {
    console.log(req.body);
    const {email, name, age} = req.body
    const newPerson = new p
    res.send("Person Added")
 
})

// const upload = multer({
//     storage,
//     limits:{
//         fileSize:1024000
//     }

// })

// url encoded form-data
// app.use(express.urlencoded({extended:true}))

//  form-data using multer middleware

// app.use(upload.single("image"))



// app.post("/form", (req,res)=>{
//     console.log(req.body)
//     console.log(req.file);
//     res.send("Form Received")
// })

// ( all for the index.ejs file
// //set EJS as the view engine

// app.set("view engine", "ejs")


// app.use("/public", express.static("public"))
// app.use("/images", express.static("images"))

// app.get("/", (req,res)=>{
//     const userName = "zainny zee"
//     res.render("index", {userName})
// })
// )



// declaring a middleware

// app.use((req,res,next)=>{
//     console.log("Start")

//     res.on("finish",()=>{
//         console.log("End")
//     })
//     next()
// })

// declaring a middleware

// app.use("/welcome",(req,res,next)=>{
// console.log("A new request received at" +Date.now())
//     next()
// })

// defining a simple router

// 



// app.get("/error", ()=>{
//     throw new Error("This is test error")
// })

// app.use((err,req,res,next)=>{
//     console.error(err.message)
//     res.send("Internal Server Error")
// })
// app.get("/welcome", (req,res)=>{
//     console.log("Middle")
//     res.send("Hello, express")
// })

// suppose we have route like /users/name/id. we will handle this by creating multiple prameters

// app.get("/things/:name/:id([0-9]{5})", (req,res)=>{
//     const {name,id} = req.params
//     res.json({id, name})
// })

// // catch-all invalid routes
// app.get("*",(req,res)=>{
//     res.send("Sorry, this is an invalid URL.")
// })




// static route
// About route
// app.get("/about", (req,res)=>{
//     res.send("this is about route")
// })

// // Contact route
// app.get("/contact", (req,res)=>{
//     res.send("this is contact route")
// }) 

// dynamic route
// this is connect to the first export in controler.js app.get("/user/:username",usernameController)
//     (req,res)=>{
//     const username = req.params.username;
//     res.send(`Welcome ${username}`)}

// third export in controller app.get("/user/login",userLogin)

// fourth export in controller app.get("/user/signup",userSignup)

// app.use("/user", router)

// app.use(express.json())

// app.post("/users", (req, res)=>{
//     const {name, email} = req.body
//     res.json({
//         message:`User ${name} with email ${email} created succesfully`
//     })

// })

// app.put("/users/:id", (req, res)=>{
    // const userId = req.params.id
    // const {name, email} = req.body
    // res.json({
    //     message: `User ${userId} updated to ${name}, ${email}`
    // })
// })

// app.delete("/users/:id",(req,res)=>{
//     const userId = req.params.id
//     res.json({
//         message:`User with ID ${userId} deleted successfully`
//     })
// })

// query string  /search?keyword=express
// this is connect to the second export in controller.js app.get("/search", searchController)
//     (req,res)=>{
//     const keyword = req.query.keyword;
//     res.send(`Searching for ${keyword}`)
// }

// initializing the express app

app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
})


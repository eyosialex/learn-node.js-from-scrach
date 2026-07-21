const { error } = require("console");
const express = require("express");
const usersmodel = require("./models/user")
const fs = require("fs");
const Mongos = require("mongoose");
const User = require("./models/user");
const app = express()
const url = "mongodb://localhost:27017/"
Mongos.connect(url).then((result) => app.listen(3000),
    console.log("connected succefully ")).catch((error) => console.log("err"));
app.set('view engine', "ejs");
app.get("/all_user", (req, res) => {
    User.find()
        .then((result) => {
            res.render("index",{
                result
            })
        }).catch((err) => {
            console.log(err)
        })
})
app.use(express.urlencoded())
app.post("/users",(req,res)=>{
console.log (req.body)
new_user=new  User( req.body);
new_user.save().then((result)=>{
    console.log("save to the database succes fully " + res.redirect("/all_user"))
}).catch((err)=>console.log (err))

})






















app.get("/adduser", (req, res) => {
    const user = new User(
        // {
        //     name: "eyosi",
        //     age: 45
        // },
        {
            name: 'efrem',
            age: 56
        },
        // {
        //     name:"hale",
        //     age:59
        // }

    )
    user.save().then((result) => {
        res.send(result);
        console.log(req.url)
    }).catch((err) => console.log(err))

})
app.get("/getbyid", (req, res) => {
    User.findById("6a529290209a2d0a61b43c78").then(
        (result) => {
            res.send(result)
        }
    ).catch((err) => {
        console.log(err)
    })



})
app.get("/", (req, res) => {
    const users = [
        {
            name: "eyosi",
            age: 12
        },
        {
            name: "fahmi",
            age: 13

        },
    ];

    res.redirect("/all_user")
})
app.get('/add_users',(req,res)=>{
    res.render("add_user");
})
app.get("/about", (req, res) => {
    const userlist = ["eyosi", "fahmi", "eyoba", "hani"];

    res.render("about", { userlist })

})
app.use((req, res) => {
    res.render("404",);
})



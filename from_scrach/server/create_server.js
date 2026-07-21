const http = require ( "http");
const fs= require("fs");
const _= require("lodash");
const num= _.random(20,30);
console .log( "the random number is : ",num);
const server= http.createServer((req,res)=>{
//
res.setHeader("Content-Type","text/html");
let path="../views/";
switch (req.url) {
    case "/":
        path+="index.html";
        res.statusCode=200
        break;
    case "/about_page":
        path+="about_page.html";
        res.statusCode=200
        break;
    case "/about-me":
        res.statusCode=301;
        res.setHeader("location","about_page")
        res.end()
    default:
        path+="404.html";
        res.statusCode=404
        break;
}
fs.readFile( path ,(err,data)=>{
    if (err){
        console.log(err);
        res.end()
    }
    else
        //res.write(data);
    
        res.end(data)
})


});
server.listen( 3000,"localhost",()=>{
    console.log( "the listenning the server now ");

})

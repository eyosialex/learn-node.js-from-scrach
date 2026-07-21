const fs=require( "fs");
// To Read File
fs.readFile("./node.txt",(err,result)=>{
    if( err){
        console.log( err);
    }
    console.log(result.toString());
});

// To Write to file 
fs.writeFile("./node.txt", "my name is eyosi what is your name please say some thing",()=>{
   console.log( "file is written now ");
})
if (!fs.existsSync("./eyosi")){
    fs.mkdir("./eyosi", (err) => {
        if (err) {
            console.log(err);
        }
        console.log("the directory created succesfully ");
    })
}
{
    fs.rmdir("./eyosi", (err) => {
        if (err)
            console.log(erro)
    });
   
}



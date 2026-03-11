/*const fs=require("fs");

// fs.writeFileSync("myfile.txt","This is my first file created using fs module");

fs.readFile("data.txt","utf8",(err,data)=>{
    if(err){
        console.log("Error reading file:",err.message);
        return;
    }
        console.log("File content:",data);
    })

    console.log("request 2d data from file");
    console.log("request 3d data from file");*/


    /*const fs=require("fs");
    try{
        const data=fs.readFileSync("data.txt","utf8");
        console.log("File content:",data);
    }
    catch(err){
        console.log("Error reading file:",err.message);
    }
    console.log("This will work after file read is completed.");
    console.log("request 2d data from file");
    console.log("request 3d data from file");*/


   /* const fs = require("fs");
    fs.writeFile("code.txt", "Hello coders! welcome", (err) => {
        if (err) {
            console.log("Error:", err.message);
            return;
        }
        console.log("File written successfully.");
    });*/


  /*  const fs = require("fs");
    fs.appendFile("data.txt", "\nNew employee added", (err) => {
        if (err) {
            console.log(err.message);
            return;
        }
        console.log("Data appended");
    });*/


    /*const fs = require("fs");
    fs.unlink("data.txt", (err) => {
        if (err) {
            console.log(err.message);
            return;
        }
        console.log("File deleted");
    });*/


    const fs = require("fs");
    fs.mkdir("employees", (err) => {
        if (err) throw err;
        console.log("Folder created");
    });
const {readFile, writeFile}= require("fs");

       readFile("./con/first.txt","utf8",(err,result)=>{

        if(err){
            console.log(err);
            return
        }
        console.log(result)

       })

       writeFile("./con/first.txt","am trying async",(err,result)=>{

        if(err){
            console.log(err);
            return;
        }
        console.log(result);
       })

      
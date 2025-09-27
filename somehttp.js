const http = require("http");

const server =http.createServer((req,res)=>{
    if(req.url=="/"){

        res.write("wellcome o home page")
    }else{

        res.write("error")
    }

res.write("heyyyy");
res.end();

})
server.listen(5000)
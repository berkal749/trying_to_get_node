const amount = 12;

if(amount<10){
    console.log("small number")
}else{

    console.log("large")
}
console.log(__dirname)
const sayHi = (name) => {
    console.log(`hello there ${name}`)

}
sayHi("ok");

const me = "achref"
module.exports={me}


 const os = require("os");
     console.log( os.userInfo());

     const currentOS ={


        name: os.type(),
        release: os.release(),
        totalMem : os.totalmem(),
        freeMem : os.freemem(),
     }
     console.log(currentOS);

     const path = require("path");
     console.log(path.sep);
     const file= path.join("/ok","letgoo","i love u")
     console.log(file);
     const base = path.basename(file);
     console.log(base);

     
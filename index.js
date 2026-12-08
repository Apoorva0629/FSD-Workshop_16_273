import {EventEmitter} from "node:events";
const task=new EventEmitter();
//register listeners
task.on("greet",(name)=>{
    console.log(`Hello ${name}`);
});
task.on("exit",(reason)=>{
    console.log('session ended because of '+reason);    
});
task.on("greet",()=>{
    console.log("classn started by chandrahas mishra");
});
task.on("exit",()=>{
    console.log("class ended");
});
//emit events
task.emit("greet","chandrahas");
task.emit("exit","class ended");
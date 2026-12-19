const http=require("http");
let students=[
    {
        id:1,name:"vijju",dep:"it"
    },
    {id:2,name:"siri",dep:"it"},
    {id:3,name:"ravi",dep:"it"}
]
const server=http.createServer((req,res)=>{
    console.log(req.method);
    console.log(req.url);
   
});
server.listen(3000,()=>{
    console.log("server is running");
});
const http=require("http")

const fs=require("fs")
// const server=http.createServer((req,res)=>{
//     // res.end("hello server file ")

//     // object: 
//  const user={
//     name:"rohan",
//     email:"rohan@gmail.com",
//     password:"123ROhan"
//  }

//     res.end(JSON.stringify(user))
//     console.log(req.url)
// })




// // html 
// const server=http.createServer((req,res)=>{
// res.end(`<h1 style="color:red;">hello seerver</h1>`)
// })



// server.listen(9000)




// fs :


// fs.readFile("demo.txt","utf-8",(err,data)=>{
// //   console.log(data)
//   if(err) throw err
//   console.log(data)

// })



// fs.readFile("index.html",(err,data){
//     console.log()
// })




// const server=http.createServer((req,res)=>{
//     fs.readFile("index.html","utf-8",(error,data)=>{
//         res.end(data)
//     })


// })





const server=http.createServer((req,res)=>{
    if(req.url==="/"){
        // res.end("homepgae")
        fs.readFile("index.html","utf-8",(error,data)=>{
        res.end(data)
        console.log("this is index working ")
    })

    }else if(req.url==="/about"){
        // res.end("this is about" )
        fs.readFile("demo.html","utf-8",(error,data)=>{
        res.end(data)
        console.log("this is index working ")
    })

    }else if(req.url==="/service"){

        res.end("this is services ")
    }else{
        res.end("unaothorized ")
    }
})

server.listen(9000)
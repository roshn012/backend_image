const express=require('express')
const app=express();
const port=4500

const userRoute = require('./routers/userRouters')
app.use('/api',userRoute);
 

app.listen(port,()=>{
    console.log(`port is listening at ${port}`)
})

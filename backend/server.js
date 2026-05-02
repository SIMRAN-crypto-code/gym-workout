const express=require('express')
const app=express()
const dotenv=require('dotenv')
const workoutroutes=require('./routes/workout')
const mongoose=require('mongoose')
const userRoutes=require('./routes/user')
dotenv.config()
const PORT=process.env.PORT
app.use((req,res,next)=>{
    console.log(req.path,req.method)
    next()
})
mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log(`connected to mongodb successfully`)
}).catch((error)=>{
    console.log(error)
})
app.use(express.json())
app.use('/api/workouts/',workoutroutes)
app.use('/api/user',userRoutes)

app.get('/',(req,res)=>{
    res.json({msg:'welcome to our application'})
})
app.listen(PORT,()=>{
    console.log(`server is up and listening on port http://localhost:${PORT}`)
})

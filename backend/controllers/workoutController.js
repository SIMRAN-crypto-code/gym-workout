const Workout=require('../models/workoutModel')
//create a workout by post
const mongoose=require('mongoose')
exports.creatework=async(req,res)=>{
    //const {title,reps,load}=req.body;
    const {title,load,reps}=req.body;
    let emptyFields=[];
    if(!title){
        emptyFields.push('title')
    }
        else if(!load){
            emptyFields.push('load')
        }
        else if(!reps){
            emptyFields.push('reps')
        }
        if(emptyFields.length>0){
            return res.status(400).json({error:'please fill out all the fields',emptyFields})
        }
    //}



     try{
        const user_id=req.user._id
            const workout=await Workout.create({title,load,reps,user_id})
            res.status(200).json(workout)
        }catch(error){
            res.status(400).json({error:error.message})
        }
}
//get all workouts
exports.getworkouts=async(req,res)=>{
    const user_id=req.user._id
    const workouts=(await Workout.find({user_id}).sort({createdAt:-1}))
    if(!workouts)
        return res.status(400).json({error:'no entries found'})
    res.status(200).json(workouts)
}

//get a single workout by its id
exports.getworkout=async(req,res)=>{
    const {id}=req.params;
    const workout=await Workout.findById(id);
    if(!workout)
        return res.status(404).json({error:'no such workout'})
    res.status(200).json(workout)

}
exports.deleteworkout=async(req,res)=>{
    const {id}=req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:'no such workout'})
    }
    const workout=await Workout.findOneAndDelete({_id:id});
    if(!workout)
        return res.status(400).json({error:'no such workout to delete'});
    res.status(200).json(workout);
}
exports.updateworkout=async(req,res)=>{
    const {id}=req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:'no such workout'})
    }
    const workout=await Workout.findOneAndUpdate({_id:id}, {...req.body}, {new:true});
    if(!workout)
        return res.status(400).json({error:'no such workout to update'});
    res.status(200).json(workout);
}

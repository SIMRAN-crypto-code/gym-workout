const express=require('express')
const router=express.Router()
const Workout=require('../models/workoutModel')
const { creatework, getworkouts, getworkout,deleteworkout,updateworkout } = require('../controllers/workoutController')
const { get } = require('mongoose')
const requireAuth=require('../middleware/requireAuth')

router.use(requireAuth)
router.get('/',getworkouts)
router.get('/:id',getworkout)
router.post('/',creatework)
router.delete('/:id',deleteworkout)
router.patch('/:id',updateworkout)

module.exports=router
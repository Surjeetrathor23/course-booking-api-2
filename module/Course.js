 const mongoose = require('mongoose');

 const CourseSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
     description:{
        type:String,
        required:true
    },
     price:{
        type:Number,
        required:true
    },
      duration:{
        type:String,
        required:true
    },
 })

 const Coursemodel = mongoose.model('Course',CourseSchema)  //course collection
 module.exports = Coursemodel
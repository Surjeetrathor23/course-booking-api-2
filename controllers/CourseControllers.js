const Coursemodel = require('../module/Course')

class CourseController {

static Coursedisplay =async(req , res) => {
    try{
        res.send("course display")
    } catch (error) {
        console.log(error)
    }
}

    }



module.exports = CourseController
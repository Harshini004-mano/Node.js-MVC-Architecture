const Student = require("../Modelsmanagement/StudentModel");



const getStudent = async(req,res) => {
    try{
        let result = {}
        if (req.query.name){
            result = await Student.find({name:req.query.name});
            res.send({
                data:result
            })
        }else{
            result = await Student.find();
            res.send({
                data:result
            });
        }


    }catch(error){  
        res.status(500).send("Something went wrong");


    };


    }


const postStudent = async (req, res) => {
  try {
    const result = await Student.create(req.body);
    res.send({
      message: "Student added successfully",
      data: result
    });
  } catch (error) {
    console.log(error);
    res.status(500).send(error.message);
  }
};

const putStudent =  async(req,res) => {
    try{

        const result = await Student.findByIdAndUpdate(req.params.id,req.body);

        res.send({
            message: "student updated successfully",
            data: result
        })
    }catch(error){
        res.status(500).send(error.message);
    }
}

const deleteStudent = async(req,res) => {
    try{
        const result = await Student.findByIdAndDelete(req.params.id);
        res.send({
            message:"student deleted successfully",
            data: result
        });

    }catch (error) {
        res.status (500).send(error.message);
    }
}
module.exports={getStudent, 
    postStudent,
    putStudent,
    deleteStudent};

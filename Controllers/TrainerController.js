const Trainer = require("../Modelsmanagement/TrainerModel")

const postTrainer = async(req,res) => {
    try{
        const result = await Trainer.create(req.body);
        res.send({
            message: "trainer added successfully",
            data:result
        });
    }catch(error){
        console.log(error);
        res.status(500).send(error.message);

    }
}

const getTrainer = async(req,res) => {
    try{
        let result = {}
        if(req.query.name){
            result = await Trainer.find({name:req.query.name});
            res.send({
                data:result
            })
        }else{
            result = await Trainer.find();
            res.send({
                data:result
            });
        }
    }catch(error){
        res.status(500).send("something went wrong")
    }
}

const putTrainer = async (req,res ) => {
    try{
        const result = await Trainer.findByIdAndUpdate(req.params.id,req.body);

        res.send({
            message: "Trainer Updated Successfully",
            data: result
        })

    }catch(error){
        res.status(500).send(error.message)
    }
}

const deleteTrainer = async(req,res) => {
    try{
        const result = await Trainer.findByIdAndDelete(req.params.id);
        res.send({
            message: " Trainer deleted Successfully",
            data: result
        })
    }catch(error){
        res.status (500).send(error.message);
    }
}
module.exports = {
    postTrainer,
    getTrainer,
    putTrainer,
    deleteTrainer
}
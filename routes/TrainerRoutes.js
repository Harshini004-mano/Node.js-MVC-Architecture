const express = require("express")

const router = express.Router()

const {postTrainer, getTrainer, putTrainer,deleteTrainer} = require("../Controllers/TrainerController")



router.post("/", postTrainer);
router.get("/", getTrainer);
router.put("/:id", putTrainer);
router.delete("/:id", deleteTrainer)

// router.delete("/:id", deleteTrainer);

module.exports = router;


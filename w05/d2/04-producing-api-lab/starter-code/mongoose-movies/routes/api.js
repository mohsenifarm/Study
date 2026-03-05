var express = require("express");
var router = express.Router();
var moviesCtrl = require("../controllers/api/movies");


router.get("/movies/:id", moviesCtrl.getOneMovie);
router.get("/movies", moviesCtrl.getAllMovies);
router.post("/movies", moviesCtrl.createOneMovie);
router.delete('/movies/:id', moviesCtrl.deleteOne);
router.put('/movies/:id', moviesCtrl.updateOne)

module.exports = router;
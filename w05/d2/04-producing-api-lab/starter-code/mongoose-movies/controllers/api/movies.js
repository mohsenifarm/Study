var Movie = require('../../models/movie');
module.exports = {
    getAllMovies,
    createOneMovie,
    getOneMovie,
    deleteOne,
    updateOne
}

function updateOne (req, res) {
    Movie.findByIdAndUpdate(req.params.id, req.body, {new:true})
    .then(function(mov){
        res.status(200).json(mov);
    })
}

function deleteOne (req, res) {
    Movie.findByIdAndDelete(req.params.id)
    .then(function(mov){
        res.status(200).json(mov);
    })
}

function getOneMovie(req, res) {
    Movie.findById(req.params.id)
    then(function(mov){
        res.status(200).json(mov);
    })
}
function createOneMovie (req, res) {
    Movie.create(req.body)
    .then(function(mov){
        res.status(201).json(mov);
    })
}

function getAllMovies(req, res) {
    Movie.find({}).populate('cast')
    .then(function(mov){
        res.status(200).json(mov);
    })
}
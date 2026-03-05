const Puppy =require('../../models/puppy');

module.exports = {
    getAllPuppies,
    createPuppy,
    getOnePuppy,
    deletePuppy,
    updatePuppy
}

function getAllPuppies (req, res) {

    Puppy.find({})
    .then(function(puppies){
        res.status(200).json(puppies);
    })
}
 function createPuppy (req, res) {
     Puppy.create(req.body)
     .then(function(pup) {
         res.status(201).json(pup);
     });
 }

 function getOnePuppy(req,res) {
     Puppy.findById(req.params.id)
     .then(function(pup){
         res.status(200).json(pup);
     })
 }
 function deletePuppy (req, res) {
     Puppy.findByIdAndDelete(req.params.id)
     .then(function(pup){
        res.status(200).json(pup);
     })
 }
 function updatePuppy (erq, res) {
     Puppy.findByIdAndUpdate(req.params.id, req.body, {new: true})
     .then(function(pup){
         res.status(200).json(pup);
     })
 }

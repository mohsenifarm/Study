var Performer = require('../models/performer');
// add the Movie model
var Movie = require('../models/movie');

module.exports = {
  new: newPerformer,
  create,
  addToCast
};

function addToCast(req, res) {
  Movie.findById(req.params.id, function(err, movie) {
    movie.cast.push(req.body.performerId);
    movie.save(function(err) {
      res.redirect(`/movies/${movie._id}`);
    });
  });
}

function create(req, res) {
  // need to "fix" date formatting to prevent day off by 1
  var s = req.body.born;
  // console.log(s);
  req.body.born = 
    `${s.substr(5,2)}-${s.substr(8,2)}-${s.substr(0,4)}`;
  Performer.create(req.body, function(err, performer) {
    res.redirect('/performers/new');
  });
}


function newPerformer(req, res) {
  //query and pass all performers to the new viewfor displaying
  Performer.find({}, function(err, performers) {
    res.render('performers/new', {
      title: 'Add Performer',
      performers
    });
  })
}

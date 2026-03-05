var Movie = require('../models/movie');
<<<<<<< HEAD
// require the Performer model
var Performer = require('../models/performer');
=======
>>>>>>> c767ae3ef7988a73b6cb03a4d1e73240447718cd

module.exports = {
  index,
  show,
  new: newMovie,
  create
};

function index(req, res) {
  Movie.find({}, function(err, movies) {
    res.render('movies/index', { title: 'All Movies', movies });
  });
}

function show(req, res) {
<<<<<<< HEAD
  Movie.findById(req.params.id)
  .populate('cast').exec(function(err, movie) {
    // Performer.find({}).where('_id').nin(movie.cast)
    Performer.find({_id: {$nin: movie.cast}})
    .exec(function(err, performers) {
      console.log(performers);
      res.render('movies/show', {
        title: 'Movie Detail', movie, performers
      });
    });
=======
  Movie.findById(req.params.id, function(err, movie) {
    res.render('movies/show', { title: 'Movie Detail', movie });
>>>>>>> c767ae3ef7988a73b6cb03a4d1e73240447718cd
  });
}

function newMovie(req, res) {
  res.render('movies/new', { title: 'Add Movie' });
}

function create(req, res) {
  // convert nowShowing's checkbox of nothing or "on" to boolean
  req.body.nowShowing = !!req.body.nowShowing;
  for (let key in req.body) {
    if (req.body[key] === '') delete req.body[key];
  }
  var movie = new Movie(req.body);
  movie.save(function(err) {
    if (err) return res.redirect('/movies/new');
    console.log(movie);
<<<<<<< HEAD
    res.redirect(`/movies/${movie._id}`);
=======
    res.redirect('/movies');
>>>>>>> c767ae3ef7988a73b6cb03a4d1e73240447718cd
  });
}

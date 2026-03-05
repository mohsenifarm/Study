var express = require('express');
var router = express.Router();
var moviesCtrl = require('../controllers/movies');

// GET /movies/new
// router.get('/', moviesCtrl.index);
router.get('/new', moviesCtrl.newMovie);
router.post('/', moviesCtrl.create);


module.exports = router;

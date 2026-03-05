<<<<<<< HEAD
// var express = require('express');
// var router = express.Router();
// var moviesCtrl = require('../controllers/movies');

// router.get('/', moviesCtrl.index);
// router.get('/new', moviesCtrl.new);
// router.get('/:id', moviesCtrl.show);
// router.post('/', moviesCtrl.create);

// module.exports = router;
=======
var express = require('express');
var router = express.Router();
var moviesCtrl = require('../controllers/movies');

router.get('/', moviesCtrl.index);
router.get('/new', moviesCtrl.new);
router.get('/:id', moviesCtrl.show);
router.post('/', moviesCtrl.create);

module.exports = router;
>>>>>>> c767ae3ef7988a73b6cb03a4d1e73240447718cd

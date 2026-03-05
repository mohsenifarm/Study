<<<<<<< HEAD
// var express = require('express');
// var router = express.Router();
// var reviewsCtrl = require('../controllers/reviews');

// router.post('/movies/:id/reviews', reviewsCtrl.create);

// module.exports = router;
=======
var express = require('express');
var router = express.Router();
var reviewsCtrl = require('../controllers/reviews');

router.post('/movies/:id/reviews', reviewsCtrl.create);

module.exports = router;
>>>>>>> c767ae3ef7988a73b6cb03a4d1e73240447718cd

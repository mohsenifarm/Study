<<<<<<< HEAD
// var express = require('express');
// var router = express.Router();
// var performersCtrl = require('../controllers/performers');

// router.get('/performers/new', performersCtrl.new);
// router.post('/performers', performersCtrl.create);
// router.post('/movies/:id/performers', performersCtrl.addToCast);

// module.exports = router;
=======
var express = require('express');
var router = express.Router();
var performersCtrl = require('../controllers/performers');

router.get('/performers/new', performersCtrl.new);
router.post('/performers', performersCtrl.create);
router.post('/movies/:id/performers', performersCtrl.addToCast);

module.exports = router;
>>>>>>> c767ae3ef7988a73b6cb03a4d1e73240447718cd

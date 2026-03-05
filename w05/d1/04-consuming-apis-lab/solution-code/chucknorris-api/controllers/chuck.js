var request = require('request');
const jokeURL = 'https://api.chucknorris.io/jokes/random?category=';
const categoriesURL = 'https://api.chucknorris.io/jokes/categories';

module.exports = {
  index
};

function index(req, res) {
  request(categoriesURL, function(err, response, body) {
    const categories = JSON.parse(body);
    if (req.query.category) {
      request(jokeURL + req.query.category, function(err, response, body) {
        const joke = JSON.parse(body)
        res.render('index', {categories, category: req.query.category, joke: joke.value});
      });
    } else {
<<<<<<< HEAD
      res.render('index', {categories, joke: null});
=======
      res.render('index', {categories, joke: null, category: null});
>>>>>>> c767ae3ef7988a73b6cb03a4d1e73240447718cd
    }
  });
}

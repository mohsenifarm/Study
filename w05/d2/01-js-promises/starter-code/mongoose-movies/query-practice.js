// utility to initialize database
// var p = new Promise(function(resolve, reject) {
//     setTimeout(function() {
//     //   resolve('Timed out!');
//     reject('Something went wrong!');
//     }, 2000);
//   });

//   p.then(function(result) {
//     console.log(result);
//   }).catch(function(err){
//       console.log(err);
//   }).finally(function() {
//       console.log('finally')
//   });

// function asyncAdd(a, b, delay) {
//     return new Promise(function(resolve) {
//       setTimeout(function() {
//         resolve(a + b);
//       }, delay);
//     });
//   }

//   asyncAdd(5,10,2000). then(function(sum){
//       console.log(sum);
//       return asyncAdd(sum,100,1000)
//   })
//   .then(function(sum) {
//       console.log(sum);
//       return asyncAdd(sum,1000,3000)
//   })
//   .then(function(sum) {
//       console.log(sum);
//   })
require("./config/database");
const Movie = require("./models/movie");
const Performer = require("./models/performer");
const data = require("./data");

// Movie.deleteMany({})
// .then(function(results) {
//   console.log('Deleted movies: ', results);
//   return Performer.deleteMany({});
// })
// .then(function(results) {
//   console.log('Deleted performers:', results);
// })
// .then(function() {
//   process.exit();
// });

//==================
// const p1 = Movie.deleteMany({});
// const p2 = Performer.deleteMany({});
// Promise.all([p1, p2])
//   .then(function(results) {
//     console.log(results);
//     return Performer.create(data.performers);
//   })
//   .then(function(performers) {
//     console.log(performers);
//   })
//   .then(function(movies) {
//     return Promise.all([
//       Performer.findOne({ name: "Mark Hamill" }),
//       Movie.findOne({ title: "Star Wars - A New Hope" })
//     ]);
//   })
//   .then(function(results) {
//     // one day we'll destructure this!
//     const mark = results[0];
//     const starWars = results[1];
//     starWars.cast.push(mark);
//     return starWars.save();
//   })
//   .then(function() {
//     process.exit();
//   });
//==================================
//LLLLLAAAAAABBBBBBBBBBB
/*-- For each exercise below, write the code as described --*/

Promise.resolve()
  .then(function() {
    console.log("HERE");
    // 1) Find all movie docs
    return Movie.find({}); // remember to return the promise!
  })
  .then(function(result) {
    console.log("1): ", result);
    // 2) Find all performer docs
    return Performer.find({});
  })
  .then(function(result) {
    console.log("2): ", result);
    // Follow the same .then structure used above from this point forward
    // Don't forget to console.log the exercise number also as shown above
    // 3) Find all movies with an MPAA Rating of 'PG'
    return Movie.find({ mpaaRating: "PG" });
  })

  // 4) Find all movies that are still showing
  .then(function(result) {
    console.log("3:) ", result);
    return Movie.find({ nowShowing: true });
  })

  // 5) Find all movies with an MPAA Rating of 'PG' or 'PG-13'
  .then(function(result) {
    console.log("4:) ", result);
    return Movie.find({ mpaaRating: { $in: ["PG", "PG-13"] } });
  })

  // 6) Find the first movie found with a releaseYear of 2018
  .then(function(result) {
    console.log("5:) ", result);
    return Movie.findOne({ releaseYear: 2018 });
  })

  // 7) Find all movies released after 1980
  .then(function(result) {
    console.log("6:)", result);
    return Movie.find({ releaseYear: 1980 });

    // 8) Find all movies whose titles start with a 'C'
    // Hint: StackOverflow will show how to use a regular expression
  })
  .then(function(result) {
    console.log("7:)", result);
    return Movie.find({ tittle: /^C/ });
  })

  // 9) Find the performer named 'Rami Malek'
  .then(function(result) {
    console.log("8:) ", result);
    return Performer.findOne({ name: "Rami Malek" });
  })
  // 10) Find all performers born before 1980
  .then(function(result) {
    console.log("9:) ", result);
    return Performer.where("born").lt(1980);
  })
  // 11) Find all performers whose name starts with a 'J'
  .then(function(result) {
    console.log("10:) ", result);
    return Performer.find({ name: /^J/ });
  })
  // 12) Add a reference to performer 'Bill Murray' to
  //     the movie Caddyshack's cast property and save.
  //     console.log the updated movie.
  .then(function(result) {
    console.log("11:) ", result);
    return Promise.all([
      Movie.findOne({ title: "Caddyshack" }),
      Performer.findOne({ name: "Bill Murray" })
    ]);
  })
  .then(function(result) {
    result[0].cast.push(result[1]);
    return result[0].save();
  })
  .then(function(result) {
    console.log("12):", result);
  })
  .then(function() {
    process.exit();
  });

var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var reviewSchema = new Schema({
  content: String,
  rating: {type: Number, min: 1, max: 5, default: 5}
}, {
  timestamps: true
});

var movieSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  releaseYear: {
    type: Number,
    default: function () {
      return new Date().getFullYear();
    }
  }, mpaaRating: String,
  nowShowing: { type: Boolean, default: false },
<<<<<<< HEAD
  reviews: [reviewSchema],
  // don't forget to add a comma above
  cast: [{type: Schema.Types.ObjectId, ref: 'Performer'}]

=======
  reviews: [reviewSchema]
>>>>>>> c767ae3ef7988a73b6cb03a4d1e73240447718cd
}, {
  timestamps: true
});

module.exports = mongoose.model('Movie', movieSchema);
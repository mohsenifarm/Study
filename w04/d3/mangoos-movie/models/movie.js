var mongoose = require('mongoose');
//optional shortcut
var Schema = mongoose.Schema;

var movieSchema = new Schema({
    title: {type: String,
    required: true
    },
    releaseYear: {type: Number, default: function() {
        return new Date().getFullYear();
    },
min: 1900
},

    mpaaRating: {type: String,
    enum: ['G','PG','PG-13','R']
    },
    cast: [String],
    nowShowing: {type: Boolean, default: false}, 
    // "timestamps: true"
    
      });
      
// Compile the schema into a model and export it
module.exports = mongoose.model('Movie', movieSchema);

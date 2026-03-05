var mongoose = require('mongoose');

mongoose.connect('mongodb://localhost/movies',
    {useNewUrlParser: true}
);


var db = mongoose.connection;

db.on('connected', function(){
    console.log(`connected to mongoDB at ${db.host}:${db.port}`);
})
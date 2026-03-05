var io = require('socket.io')();

// object to track player's initials
var players = {};

io.on('connection', function (socket) {
   socket.on('register-player', function (initials) {
     players[socket.id] = initials;
     io.emit('update-player-list', Object.values(players));
   });

    socket.on('add-circle', function (data) {
      io.emit('add-circle', data);
    });

    socket.on('clear-display', function () {
      io.emit('clear-display');
    });

    socket.on('disconnect', function () {
        delete players[socket.id];
        io.emit('update-player-list', Object.values(players));
      });

});

module.exports = io;

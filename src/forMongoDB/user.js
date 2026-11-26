const mongoose = require('mongoose');

const userInfo = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2
  },
  lastName: {
    type: String,
    required: true,
    minlength: 2
  },
  username: {
    type: String,
    required: true,
    minlength: 5
  }
});

const User = mongoose.model('user', userInfo );

module.exports = User;
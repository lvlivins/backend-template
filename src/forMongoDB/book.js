const mongoose = require('mongoose');

const bookInfo = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 2
  },
  author: {
    type: String,
    required: true,
    minlength: 2
  },
  year: {
    type: Number,
    required: true
  }
});

const Book = mongoose.model('book', bookInfo);

module.exports = Book;
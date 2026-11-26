const Book = require('../forMongoDB/book');

const getBooks = (request, response) => {
  Book.find({})
    .then((books) => {
      response.status(200);
      response.send(books);
    })
    .catch((error) => {
      response.status(500);
      response.send({ message: error.message });
    });
};

const getBook = (request, response) => {
  const { book_id } = request.params;

  Book.findById(book_id)
    .then((book) => {
      if (!book) {
        response.status(404);
        response.send({ message: 'Книга не найдена' });
        return;
      }

      response.status(200);
      response.send(book);
    })
    .catch((error) => {
      response.status(500);
      response.send({ message: error.message });
    });
};

const updateBook = (request, response) => {
  const { book_id } = request.params;
  const data = request.body;

  Book.findByIdAndUpdate(book_id, data, { new: true, runValidators: true })
    .then((book) => {
      if (!book) {
        response.status(404);
        response.send({ message: 'Книга не найдена' });
        return;
      }

      response.status(200);
      response.send(book);
    })
    .catch((error) => {
      response.status(500);
      response.send({ message: error.message });
    });
};

const deleteBook = (request, response) => {
  const { book_id } = request.params;

  Book.findByIdAndDelete(book_id)
    .then((book) => {
      if (!book) {
        response.status(404);
        response.send({ message: 'Книга не найдена' });
        return;
      }

      response.status(200);
      response.send(book);
    })
    .catch((error) => {
      response.status(500);
      response.send({ message: error.message });
    });
};

module.exports = {
  getBooks,
  getBook,
  updateBook,
  deleteBook
};
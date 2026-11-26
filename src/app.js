const express = require('express');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const userRouter = require('./routes/users');
const bookRouter = require('./routes/books');
const loggerOne = require('./middlewares/loggerOne');

dotenv.config();

const {
  PORT = 3005,
  API_URL = 'http://127.0.0.1',
  MONGO_URL = 'mongodb://127.0.0.1:27017/backend'
} = process.env;

mongoose.connect(MONGO_URL)
  .then(() => console.log('Connected to MongoDB'))
  .catch((error) => console.log(error));

const app = express();

app.use(loggerOne);
app.use(cors());
app.use(bodyParser.json());

// get запрос
const helloWorld = (request, response) => {
  response.status(200);
  response.send({ message: 'Hello, World!' });
};

app.get('/', helloWorld);

app.use(userRouter);
app.use(bookRouter);

// post запрос
app.post('/', (request, response) => {
  response.status(200);
  response.send({ message: 'Hello from POST' });
});

app.use((request, response) => {
  response.status(404);
  response.send({ message: 'Страница не существует' });
});

app.use((error, request, response, next) => {
  response.status(500);
  response.send({ message: error.message });
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Ссылка на сервер: ${API_URL}:${PORT}`);
});
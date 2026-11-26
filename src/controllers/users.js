const User = require('../forMongoDB/user');

const getUsers= (request, response) => {
  User.find({})
    .then((users) => {
      response.status(200);
      response.send(users);
    })
    .catch((error) => {
      response.status(500);
      response.send({ message: error.message });
    });
};

const getUser = (request, response) => {
  const { user_id } = request.params;

  User.findById(user_id)
    .then((user) => {
      if (!user) {
        response.status(404);
        response.send({ message: 'Юзер не найден' });
        return;
      }

      response.status(200);
      response.send(user);
    })
    .catch((error) => {
      response.status(500);
      response.send({ message: error.message });
    });
};

const createUser = (request, response) => {
  response.status(201);
  response.send(request.body);
};

const updateUser = (request, response) => {
  const { user_id } = request.params;
  const data = request.body;

  User.findByIdAndUpdate(user_id, data, { new: true, runValidators: true })
    .then((user) => {
      if (!user) {
        response.status(404);
        response.send({ message: 'Юзер не найден' });
        return;
      }

      response.status(200);
      response.send(user);
    })
    .catch((error) => {
      response.status(500);
      response.send({ message: error.message });
    });
};

const deleteUser = (request, response) => {
  const { user_id } = request.params;

  User.findByIdAndDelete(user_id)
    .then((user) => {
      if (!user) {
        response.status(404);
        response.send({ message: 'Юзер не найден' });
        return;
      }

      response.status(200);
      response.send(user);
    })
    .catch((error) => {
      response.status(500);
      response.send({ message: error.message });
    });
};

module.exports = {
  getUser,
  getUsers,
  createUser,
  updateUser,
  deleteUser
}
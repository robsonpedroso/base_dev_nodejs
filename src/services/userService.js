const { User } = require('../models');

async function findAll() {
  return User.find({ active: true }).sort({ createdAt: -1 });
}

async function findById(id) {
  const user = await User.findById(id);
  if (!user) {
    const error = new Error('Usuário não encontrado');
    error.statusCode = 404;
    throw error;
  }
  return user;
}

async function create(data) {
  const user = new User(data);
  return user.save();
}

async function update(id, data) {
  const user = await findById(id);
  Object.assign(user, data);
  return user.save();
}

async function remove(id) {
  const user = await findById(id);
  user.active = false;
  return user.save();
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};

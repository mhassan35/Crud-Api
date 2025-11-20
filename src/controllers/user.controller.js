// src/controllers/user.controller.js
const users = require("../data/users");

exports.getUsers = (req, res, next) => {
  try {
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

exports.getUserById = (req, res, next) => {
  try {
    const user = users.find(u => u.id === parseInt(req.params.id));

    if (!user) {
      const err = new Error("User not found");
      err.statusCode = 404;
      return next(err);
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

exports.createUser = (req, res, next) => {
  try {
    const { name } = req.body;

    if (!name) {
      const err = new Error("Name is required");
      err.statusCode = 400;
      return next(err);
    }

    const newUser = { id: Date.now(), name };
    users.push(newUser);

    res.status(201).json({ success: true, data: newUser });
  } catch (error) {
    next(error);
  }
};

const userService = require("../services/userService");

exports.register = async (req, res) => {
  try {
    await userService.createUser(req.body);
    res.json({ message: "Registration successful" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const user = await userService.login(req.body);
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    res.json({ message: "Login successful", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllUsers = async (req, res) => {
  const users = await userService.getAllUsers();
  res.json(users);
};

exports.getUserById = async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  res.json(user);
};

exports.updateUser = async (req, res) => {
  await userService.updateUser(req.params.id, req.body);
  res.json({ message: "User updated successfully" });
};

exports.deleteUser = async (req, res) => {
  await userService.deleteUser(req.params.id);
  res.sendStatus(204);
};

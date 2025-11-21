const userModel = require('../models/user');

const getAllUsers = (req, res) => {
    const users = userModel.getAll();
    res.json(users);
};

const getUserById = (req, res) => {
    const id = parseInt(req.params.id);
    const user = userModel.getById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
};

const createUser = (req, res) => {
    if (!req.body.name || !req.body.email) {
        return res.status(400).json({ message: 'Name and email are required' });
    }
    const newUser = userModel.create({
        name: req.body.name,
        email: req.body.email
    });
    res.status(201).json(newUser);
};

const updateUser = (req, res) => {
    const id = parseInt(req.params.id);
    const updatedUser = userModel.update(id, req.body);
    if (!updatedUser) return res.status(404).json({ message: 'User not found' });
    res.json(updatedUser);
};

const deleteUser = (req, res) => {
    const id = parseInt(req.params.id);
    const deletedUser = userModel.remove(id);
    if (!deletedUser) return res.status(404).json({ message: 'User not found' });
    res.json(deletedUser);
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};

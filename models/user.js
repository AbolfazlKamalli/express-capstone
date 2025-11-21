// In-memory database
let users = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' }
];

const getAll = () => users;

const getById = (id) => users.find(u => u.id === id);

const create = (user) => {
    const newUser = {
        id: users.length + 1,
        ...user
    };
    users.push(newUser);
    return newUser;
};

const update = (id, updatedData) => {
    const user = users.find(u => u.id === id);
    if (!user) return null;

    Object.assign(user, updatedData);
    return user;
};

const remove = (id) => {
    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex === -1) return null;

    const deletedUser = users.splice(userIndex, 1);
    return deletedUser[0];
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};

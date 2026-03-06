const UserModel = require('../model/User');
const User1Model = require('../model/User1');

// Create User
exports.create = async (req, res) => {
    if (!req.body.email) {
        return res.status(400).send({ message: "Email required" });
    }

    try {
        const user = await UserModel.create(req.body);
        res.send({ message: "User created successfully!", user });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};

// Get all users
exports.findAll = async (req, res) => {
    try {
        const users = await UserModel.find();
        res.send(users);
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};

// Get single user
exports.findOne = async (req, res) => {
    try {
        const user = await UserModel.findById(req.params.id);
        if (!user) return res.status(404).send({ message: "User not found" });
        res.send(user);
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};

// Update user
exports.update = async (req, res) => {
    try {
        const user = await UserModel.findByIdAndUpdate(req.params.id, req.body);
        if (!user) return res.status(404).send({ message: "User not found" });
        res.send({ message: "User updated" });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};

// Delete user
exports.destroy = async (req, res) => {
    try {
        const user = await UserModel.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).send({ message: "User not found" });
        res.send({ message: "User deleted successfully!" });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};

// Create User1
exports.createUserone = async (req, res) => {
    try {
        const user1 = await User1Model.create(req.body);
        res.send({ message: "User1 created", user1 });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};

// Aggregated Data
exports.getAggregatedUserData = async (req, res) => {
    try {
        const result = await UserModel.aggregate([
            { $match: { email: req.params.email } },
            {
                $lookup: {
                    from: "user1s", // IMPORTANT FIX
                    localField: "email",
                    foreignField: "email",
                    as: "user1Data"
                }
            },
            {
                $unwind: {
                    path: "$user1Data",
                    preserveNullAndEmptyArrays: true
                }
            }
        ]);

        if (!result.length) {
            return res.status(404).send({ message: "Email not found" });
        }

        res.send(result[0]);
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};

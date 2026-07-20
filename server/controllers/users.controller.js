const bcrypt = require("bcrypt");
const User = require("../models/user");

const registerUser = async (req, res) => {

    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword
    });

    res.status(201).json({
        message: "User Registered Successfully",
        user
    });

};

module.exports = {
    registerUser
};
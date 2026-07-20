const bcrypt = require("bcrypt");

const password = "123456";

const checkPassword = async () => {

    // Create Hash
    const hashedPassword = await bcrypt.hash(password, 10);

    console.log("Hashed Password:", hashedPassword);

    // Compare Password
    const isMatch = await bcrypt.compare(password, hashedPassword);

    console.log("Password Match:", isMatch);

};

checkPassword();
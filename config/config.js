const dotenv = require("dotenv");
dotenv.config();

const _config = {
    PORT:process.env.PORT
};

module.exports = Object.freeze(_config);
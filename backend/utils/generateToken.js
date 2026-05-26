const jwt = require('jsonwebtoken');
const { getRequiredEnv } = require('../config/env');

const generateToken = (id) =>
  jwt.sign({ id }, getRequiredEnv('JWT_SECRET'), { expiresIn: '7d' });

module.exports = generateToken;

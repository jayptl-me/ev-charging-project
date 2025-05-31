const jwt = require('jsonwebtoken');

const generateToken = (userId) => {
  return jwt.sign(
    { userId }, 
    process.env.JWT_SECRET, 
    { 
      expiresIn: '7d',
      issuer: 'charging-station-app',
      audience: 'charging-station-users'
    }
  );
};

module.exports = {
  generateToken
};

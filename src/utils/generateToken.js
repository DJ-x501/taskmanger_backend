const jwt = require('jsonwebtoken');

function generateToken(payload){
    const key = process.env.JWT_SECRET_KEY;
    const tokenPayload = { id: payload.id, email: payload.email };

    const token = jwt.sign(tokenPayload, key, { expiresIn: '2h' });
    return token;
}

module.exports = generateToken;
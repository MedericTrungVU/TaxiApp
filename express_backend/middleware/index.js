const jwtSecret = require('../config/jwtSecret');
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    let authHeaderToken = req.get("Authorization");
    if(!authHeaderToken){
        res.status(401).json({error: 'Missing Authorization Header'});
    }
    try {
        jwt.verify(authHeaderToken, jwtSecret);
        next();
    } catch (err) {
        res.status(401).json(err);
    }
}
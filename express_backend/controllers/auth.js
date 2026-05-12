const bcrypt = require('bcrypt');
const AppUser = require('../model/AppUser');
const jwt = require('jsonwebtoken');

exports.createUser = async (req, res) => {
    try {
        console.log(req.body);
        let { firstName, lastName, email, password } = req.body;
        let user = await AppUser.findOne({email})
        if (user) {
            // - set a const error to new Error(` An Account ...`)
            // - set statusCode for error like a property à 409
            // - throw error and remove old part "return ..."
            const err = new Error(`An account with th email ${email} already exists`);
            err.status(409);
            throw err;
        } else {
            let hashedPassword = await bcrypt.hash(password, 12);
            let newUser = new AppUser({
                firstName,
                lastName,
                email,
                password: hashedPassword
            });
            let result = await newUser.save();
            // res.status(200).send(`You save a user: ${result}`);
            return res.status(200).send(result);
        }
    }
    catch(err){
        return res.status(500).send(err);
    }
}

exports.loginController = async (req, res) => {
    try {
        console.log(req.body);
        let { email, password } = req.body;
        let user = await AppUser.findOne({email});
        if(user!=null){
            let isPasswordCorrect = await bcrypt.compare(password, user.password);
            if(isPasswordCorrect) {
                const token = jwt.sign(user.email, 'MySuperSecret');
                return res.status(200).json({token});
            } else {
                return res.status(401).send(`Password does not match ${email}`);
            }
        } else {
            return res.status(401).send(`${email} does not exist`);
        }
    }
    catch(err){
        return res.status(500).send(err);
    }
}
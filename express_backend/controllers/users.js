const bcrypt = require('bcrypt');
const AppUser = require('../model/AppUser');

exports.getUser = async (req, res) => {
    let usersFromDB = await AppUser.find({});
    let usersWithoutPassword = usersFromDB.map(user => ({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email
    }));
    // console.log(Object.getOwnPropertyNames(req));
    return res.status(200).json(usersWithoutPassword);
}

// exports.createUser = async (req, res) => {
//     try {
//         console.log(req.body);
//         let { firstName, lastName, email, password } = req.body;
//         let user = await AppUser.findOne({email})
//         if (user) {
//             return res.status(409).send(`An account with th email ${email} already exists`);
//         } else {
//             let hashedPassword = bcrypt.hash(password, 12);
//             let newUser = new AppUser({
//                 firstName,
//                 lastName,
//                 email,
//                 password: hashedPassword
//             });
//             let result = await newUser.save();
//             // res.status(200).send(`You save a user: ${result}`);
//             return res.status(200).send(result);
//         }
//     }
//     catch(err){
//         return res.status(500).send(err);
//     }
// }

// exports.loginController = async (req, res) => {
//     try {
//         console.log(req.body);
//         let { email, password } = req.body;
//         let user = await AppUser.findOne({email});
//         if(user){
//             let isPasswordCorrect = await bcrypt.compare(password, user.password);
//             if(isPasswordCorrect) {
//                 return res.status(200).send(`Password does not match ${email}`);
//             } else {
//                 return res.status(401).send(`${email} does not exist`);
//             }
//         } else {
//             return res.status(401).send(`${email} does not exist`);
//         }
//     }
//     catch(err){
//         return res.status(500).send(err);
//     }
// }
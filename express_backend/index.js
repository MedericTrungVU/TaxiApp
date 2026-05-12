const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const mongoDBPath = require('./config/mongoDB');
const userRouter = require('./routes/users');
const authRouter = require('./routes/auth');
const authMiddleware = require('./middleware');
const fbConfig = require('./config/fb');
const passport = require('./passport/setup');
const PORT = 4000;

app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());

// Initialize passport
app.use(passport.initialize());
app.use(passport.session());

app.use('/auth', authRouter);

// Set up Facebook auth routes
app.get('/auth/facebook', passport.authenticate('facebook'));

app.get('/auth/facebook/callback',
  passport.authenticate('facebook', { failureRedirect: '/auth/facebook' }),
  // Redirect user back to the mobile app using Linking with a custom protocol OAuthLogin
  (req, res) => res.redirect('exp://192.168.1.22:19000/--/?user=' + JSON.stringify(req.user)));

app.use('*', authMiddleware);
app.use('/users', userRouter);
/** MongoDB part */
const AppUser = require('./model/AppUser');
const mongoose = require('mongoose');
mongoose.connect(mongoDBPath, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then((result) => { 
    // console.log(result);
    console.log('Connected to MongoDB');
    // Launch the server on the port 4000
    const server = app.listen(PORT, () => {
    const { address, port } = server.address();
    console.log(`Listening at http://${address}:${port}`);
    });
    // app.listen(PORT, () => console.log(`server listening on port ${PORT}`));
}).catch(err => console.log(err));
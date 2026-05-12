const passport = require('passport');
const FacebookStrategy = require('passport-facebook').Strategy;
const fbConfig = require('../config/fb');

// Transform Facebook profile because Facebook and Google profile objects look different
// and we want to transform them into user objects that have the same set of attributes
const transformFacebookProfile = (profile) => ({
  name: profile.name,
  avatar: profile.picture.data.url,
});

// Transform Google profile into user object
const transformGoogleProfile = (profile) => ({
  name: profile.displayName,
  avatar: profile.image.url,
});

// Register Facebook Passport strategy
passport.use(new FacebookStrategy(fbConfig,
  // Gets called when user authorizes access to their profile
  async (accessToken, refreshToken, profile, done) =>
    // Return done callback and pass transformed user object
   done(null, transformFacebookProfile(profile._json))
));

// Serialize user into the sessions
passport.serializeUser((user, done) => done(null, user));

// Deserialize user from the sessions
passport.deserializeUser((user, done) => done(null, user));

module.exports = passport;
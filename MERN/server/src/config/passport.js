import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as GitHubStrategy } from 'passport-github2';
import { Strategy as FacebookStrategy } from 'passport-facebook';
import User from '../models/User.js';

const SERVER_BASE_URL = process.env.SERVER_BASE_URL || 'http://localhost:4000';

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user || false);
  } catch (e) {
    done(e, null);
  }
});

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: `${SERVER_BASE_URL}/auth/google/callback`
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          const email = Array.isArray(profile.emails) && profile.emails[0] ? profile.emails[0].value : undefined;
          const photo = Array.isArray(profile.photos) && profile.photos[0] ? profile.photos[0].value : undefined;
          let user = await User.findOne({ provider: 'google', providerId: profile.id });
          if (!user) {
            user = await User.create({
              provider: 'google',
              providerId: profile.id,
              name: profile.displayName,
              email,
              photo
            });
          }
          return done(null, user);
        } catch (e) {
          return done(e);
        }
      }
    )
  );
}

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  passport.use(
    new GitHubStrategy(
      {
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
        callbackURL: `${SERVER_BASE_URL}/auth/github/callback`
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          const email = Array.isArray(profile.emails) && profile.emails[0] ? profile.emails[0].value : undefined;
          const photo = Array.isArray(profile.photos) && profile.photos[0] ? profile.photos[0].value : undefined;
          let user = await User.findOne({ provider: 'github', providerId: profile.id });
          if (!user) {
            user = await User.create({
              provider: 'github',
              providerId: profile.id,
              name: profile.displayName || profile.username,
              email,
              photo
            });
          }
          return done(null, user);
        } catch (e) {
          return done(e);
        }
      }
    )
  );
}

if (process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET) {
  passport.use(
    new FacebookStrategy(
      {
        clientID: process.env.FACEBOOK_APP_ID,
        clientSecret: process.env.FACEBOOK_APP_SECRET,
        callbackURL: `${SERVER_BASE_URL}/auth/facebook/callback`,
        profileFields: ['id', 'displayName', 'photos', 'email']
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          const email = Array.isArray(profile.emails) && profile.emails[0] ? profile.emails[0].value : undefined;
          const photo = Array.isArray(profile.photos) && profile.photos[0] ? profile.photos[0].value : undefined;
          let user = await User.findOne({ provider: 'facebook', providerId: profile.id });
          if (!user) {
            user = await User.create({
              provider: 'facebook',
              providerId: profile.id,
              name: profile.displayName,
              email,
              photo
            });
          }
          return done(null, user);
        } catch (e) {
          return done(e);
        }
      }
    )
  );
}

import 'dotenv/config';
import express from 'express';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import mongoose from 'mongoose';
import morgan from 'morgan';
import cors from 'cors';
import passport from 'passport';
import './config/passport.js';
import authRouter from './routes/auth.js';
import apiRouter from './routes/api.js';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_oauth_unsplash';
const SESSION_SECRET = process.env.SESSION_SECRET || 'change_me';
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
const PORT = process.env.SERVER_PORT ? Number(process.env.SERVER_PORT) : 4000;

await mongoose.connect(MONGO_URI);

const app = express();
app.use(morgan('dev'));
app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(
  session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: MONGO_URI }),
    cookie: { httpOnly: true, sameSite: 'lax' }
  })
);
app.use(passport.initialize());
app.use(passport.session());

app.use('/auth', authRouter);
app.use('/api', apiRouter);

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {});

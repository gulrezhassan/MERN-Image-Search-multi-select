import { Router } from 'express';
import passport from 'passport';

const router = Router();

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { failureRedirect: '/' }), (req, res) => {
  const client = process.env.CLIENT_URL || 'http://localhost:5173';
  res.redirect(client);
});

router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));
router.get('/github/callback', passport.authenticate('github', { failureRedirect: '/' }), (req, res) => {
  const client = process.env.CLIENT_URL || 'http://localhost:5173';
  res.redirect(client);
});

router.get('/facebook', passport.authenticate('facebook', { scope: ['email'] }));
router.get('/facebook/callback', passport.authenticate('facebook', { failureRedirect: '/' }), (req, res) => {
  const client = process.env.CLIENT_URL || 'http://localhost:5173';
  res.redirect(client);
});

router.get('/logout', (req, res) => {
  req.logout(err => {
    if (err) return res.status(500).json({ error: 'Logout failed' });
    res.json({ ok: true });
  });
});

router.get('/user', (req, res) => {
  res.json({ user: req.user || null });
});

export default router;

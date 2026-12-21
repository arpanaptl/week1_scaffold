const router = require('express').Router();
const authJwtGuard = require('../middleware/authJwtGuard');
router.get('/protected', authJwtGuard, (req, res) => res.json({ status: 'ok', user: req.user }));
module.exports = router;

const express = require('express');
const crypto = require('crypto');
const { listKeys, addKey, removeKeyById } = require('../keyStore');

const router = express.Router();

function requireAdmin(req, res, next) {
  const adminSecret = process.env.ADMIN_SECRET || '';
  const provided = req.header('x-admin-secret') || '';
  if (adminSecret && provided && provided === adminSecret) return next();
  return res.status(401).json({ success: false, error: 'Unauthorized' });
}

router.get('/keys', requireAdmin, (req, res) => {
  const keys = listKeys().map(k => ({
    id: k.id,
    prefix: k.prefix,
    createdAt: k.createdAt,
    revoked: !!k.revoked
  }));
  res.json({ success: true, keys });
});

router.post('/keys', requireAdmin, (req, res) => {
  // Generate a random test key
  const raw = 'sk_test_' + crypto.randomBytes(24).toString('hex').slice(0, 32);
  const hash = crypto.createHash('sha256').update(raw, 'utf8').digest('hex');
  const id = 'key_' + crypto.randomUUID();
  const record = {
    id,
    prefix: raw.slice(0, 10) + '…',
    sha256: hash,
    createdAt: new Date().toISOString(),
    revoked: false
  };
  addKey(record);
  // Return raw once (client must store it); server stores only hash
  res.json({ success: true, key: raw, id, createdAt: record.createdAt });
});

router.delete('/keys/:id', requireAdmin, (req, res) => {
  const ok = removeKeyById(req.params.id);
  res.json({ success: ok });
});

module.exports = router;



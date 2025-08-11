const fs = require('fs');
const path = require('path');

const STORE_DIR = path.join(__dirname, 'data');
const STORE_FILE = path.join(STORE_DIR, 'api-keys.json');

function ensureStore() {
  if (!fs.existsSync(STORE_DIR)) {
    fs.mkdirSync(STORE_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_FILE)) {
    fs.writeFileSync(STORE_FILE, JSON.stringify({ keys: [] }, null, 2), 'utf8');
  }
}

function readStore() {
  ensureStore();
  const raw = fs.readFileSync(STORE_FILE, 'utf8');
  try {
    const data = JSON.parse(raw);
    if (!data.keys || !Array.isArray(data.keys)) return { keys: [] };
    return data;
  } catch {
    return { keys: [] };
  }
}

function writeStore(data) {
  ensureStore();
  fs.writeFileSync(STORE_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function listKeys() {
  const { keys } = readStore();
  return keys;
}

function addKey(keyRecord) {
  const store = readStore();
  store.keys.push(keyRecord);
  writeStore(store);
  return keyRecord;
}

function removeKeyById(keyId) {
  const store = readStore();
  const before = store.keys.length;
  store.keys = store.keys.filter(k => k.id !== keyId);
  writeStore(store);
  return before !== store.keys.length;
}

module.exports = { listKeys, addKey, removeKeyById };



const getRequiredEnv = (key) => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

const getClientOrigins = () => {
  const defaults = ['http://localhost:5173', 'http://localhost:3000'];
  const configured = (process.env.CLIENT_URL || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return [...new Set([...configured, ...defaults])];
};

module.exports = { getRequiredEnv, getClientOrigins };

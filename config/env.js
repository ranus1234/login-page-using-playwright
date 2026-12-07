// Central place for environment-driven test data. Override via env vars (e.g. in CI).
module.exports = {
  credentials: {
    username: process.env.APP_USER || 'standard_user',
    password: process.env.APP_PASS || 'secret_sauce',
  },
  searchTitle: process.env.SEARCH_TITLE || 'Backpack',
  missingTitle: 'NoSuchProduct123',
};

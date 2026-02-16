const serverClientOrBoth = require('./ServerClientOrBoth');

const testOnly = (_clientWebpackConfig, _serverWebpackConfig, _rscWebpackConfig) => {
  // Place test-only webpack tweaks here.
};

module.exports = serverClientOrBoth(testOnly);

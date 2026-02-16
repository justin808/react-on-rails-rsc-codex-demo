const serverClientOrBoth = require('./ServerClientOrBoth');

const productionEnvOnly = (_clientWebpackConfig, _serverWebpackConfig, _rscWebpackConfig) => {
  // Place production-only webpack tweaks here.
};

module.exports = serverClientOrBoth(productionEnvOnly);

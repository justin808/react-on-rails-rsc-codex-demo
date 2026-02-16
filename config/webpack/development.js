const { config } = require('shakapacker');
const serverClientOrBoth = require('./ServerClientOrBoth');

const developmentEnvOnly = (clientWebpackConfig, _serverWebpackConfig, _rscWebpackConfig) => {
  if (process.env.WEBPACK_SERVE) {
    if (config.assets_bundler === 'rspack') {
      // eslint-disable-next-line global-require
      const ReactRefreshPlugin = require('@rspack/plugin-react-refresh');
      clientWebpackConfig.plugins.push(new ReactRefreshPlugin());
    } else {
      // eslint-disable-next-line global-require
      const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
      clientWebpackConfig.plugins.push(new ReactRefreshWebpackPlugin());
    }
  }
};

module.exports = serverClientOrBoth(developmentEnvOnly);

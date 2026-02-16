const commonWebpackConfig = require('./commonWebpackConfig');
const { RSCWebpackPlugin } = require('react-on-rails-rsc/WebpackPlugin');

const configureClient = () => {
  const clientConfig = commonWebpackConfig();

  // server-bundle is built only by serverWebpackConfig
  delete clientConfig.entry['server-bundle'];

  // Required for RSC client references
  clientConfig.plugins.push(new RSCWebpackPlugin({ isServer: false }));

  return clientConfig;
};

module.exports = configureClient;

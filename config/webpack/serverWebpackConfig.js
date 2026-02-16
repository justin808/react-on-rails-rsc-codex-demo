const path = require('path');
const { config } = require('shakapacker');
const commonWebpackConfig = require('./commonWebpackConfig');
const { RSCWebpackPlugin } = require('react-on-rails-rsc/WebpackPlugin');

const bundler = config.assets_bundler === 'rspack'
  ? require('@rspack/core')
  : require('webpack');

function extractLoader(rule, loaderName) {
  if (!Array.isArray(rule.use)) return null;
  return rule.use.find((item) => {
    const testValue = typeof item === 'string' ? item : item.loader;
    return testValue && testValue.includes(loaderName);
  });
}

// rscBundle: true when building the dedicated RSC bundle
const configureServer = (rscBundle = false) => {
  const serverWebpackConfig = commonWebpackConfig();

  const serverEntry = {
    'server-bundle': serverWebpackConfig.entry['server-bundle'],
  };

  if (!serverEntry['server-bundle']) {
    throw new Error("Create app/javascript/packs/server-bundle.js for SSR builds");
  }

  serverWebpackConfig.entry = serverEntry;
  serverWebpackConfig.optimization = { minimize: false };

  if (!rscBundle) {
    serverWebpackConfig.plugins.push(new RSCWebpackPlugin({ isServer: true }));
  }

  serverWebpackConfig.plugins.unshift(new bundler.optimize.LimitChunkCountPlugin({ maxChunks: 1 }));

  const serverBundleOutputPath = config.privateOutputPath || path.resolve(__dirname, '../../ssr-generated');
  serverWebpackConfig.output = {
    filename: 'server-bundle.js',
    globalObject: 'this',
    libraryTarget: 'commonjs2',
    path: serverBundleOutputPath,
  };

  // Keep SSR bundle un-hashed and CSS-free
  serverWebpackConfig.plugins = serverWebpackConfig.plugins.filter(
    (plugin) =>
      plugin.constructor.name !== 'WebpackAssetsManifest' &&
      plugin.constructor.name !== 'MiniCssExtractPlugin' &&
      plugin.constructor.name !== 'ForkTsCheckerWebpackPlugin',
  );

  const { rules } = serverWebpackConfig.module;
  rules.forEach((rule) => {
    if (Array.isArray(rule.use)) {
      rule.use = rule.use.filter((item) => {
        const testValue = typeof item === 'string' ? item : item?.loader;
        return !(testValue && (testValue.match(/mini-css-extract-plugin/) || testValue === 'style-loader'));
      });

      const cssLoader = extractLoader(rule, 'css-loader');
      if (cssLoader && cssLoader.options) {
        cssLoader.options.modules = { exportOnlyLocals: true };
      }

      const babelLoader = extractLoader(rule, 'babel-loader');
      if (babelLoader && babelLoader.options) {
        babelLoader.options.caller = { ssr: true };
      }
    } else if (rule.use && (rule.use.loader === 'url-loader' || rule.use.loader === 'file-loader')) {
      rule.use.options.emitFile = false;
    }
  });

  serverWebpackConfig.devtool = 'eval';
  serverWebpackConfig.target = 'node';
  serverWebpackConfig.node = false;

  return serverWebpackConfig;
};

module.exports = {
  default: configureServer,
  extractLoader,
};

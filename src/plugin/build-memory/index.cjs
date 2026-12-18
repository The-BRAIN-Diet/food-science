const path = require('node:path');

/** Bound compilation work independently of the existing Terser worker cap. */
module.exports = function buildMemoryPlugin() {
  return {
    name: 'production-build-memory',
    configureWebpack(config, isServer) {
      if (config.mode !== 'production') return {};

      const generatedDir = config.resolve?.alias?.['@generated'];
      if (isServer || typeof generatedDir !== 'string') return {parallelism: 1};

      const globalData = path.join(generatedDir, 'globalData.json');
      return {
        parallelism: 1,
        module: {
          rules: [{
            test: resource => resource === globalData,
            type: 'javascript/auto',
            use: require.resolve('./global-data-loader.cjs'),
          }],
        },
      };
    },
  };
};

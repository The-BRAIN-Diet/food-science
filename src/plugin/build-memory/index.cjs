const path = require('node:path');

function compilerProfile() {
  const name = 'BrainBuildProfile';
  return {
    apply(compiler) {
      const start = performance.now();
      const report = stage => {
        const {rss, heapUsed} = process.memoryUsage();
        const mib = bytes => Math.round(bytes / 2 ** 20);
        console.log('[build profile]', JSON.stringify({
          compiler: compiler.name,
          stage,
          seconds: Math.round((performance.now() - start) / 1000),
          rssMiB: mib(rss),
          heapUsedMiB: mib(heapUsed),
          peakRssMiB: Math.round(process.resourceUsage().maxRSS / 1024),
        }));
      };
      compiler.hooks.beforeRun.tap(name, () => report('compile-start'));
      compiler.hooks.thisCompilation.tap(name, compilation => {
        const stage = compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE;
        compilation.hooks.processAssets.tap({name, stage: stage - 1}, () => report('before-minification'));
        compilation.hooks.processAssets.tap({name, stage: stage + 1}, () => report('after-minification'));
      });
      compiler.hooks.done.tap(name, () => report('compile-end'));
    },
  };
}

/** Bound compilation work independently of the existing Terser worker cap. */
module.exports = function buildMemoryPlugin() {
  return {
    name: 'production-build-memory',
    configureWebpack(config, isServer) {
      if (config.mode !== 'production') return {};

      const common = {parallelism: 1};
      if (process.env.BRAIN_BUILD_PROFILE === '1') common.plugins = [compilerProfile()];
      const generatedDir = config.resolve?.alias?.['@generated'];
      if (isServer || typeof generatedDir !== 'string') return common;

      const globalData = path.join(generatedDir, 'globalData.json');
      return {
        ...common,
        optimization: {
          splitChunks: {
            cacheGroups: {
              brainGeneratedData: {
                test: module => {
                  const file = module.resource;
                  return typeof file === 'string' && (file === globalData ||
                    /[\\/]src[\\/]data[\\/](?:brs[1-6]|brs-x)InputMapping\.generated\.json$/.test(file) ||
                    /[\\/]src[\\/]data[\\/]rankedFoodSources\.generated\.json$/.test(file));
                },
                name: module => 'brain-data-' + path.basename(module.resource, '.json').replace('.generated', ''),
                chunks: 'all',
                enforce: true,
                priority: 40,
              },
            },
          },
        },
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

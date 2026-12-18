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
      const sharedData = new Map([
        [globalData, 'globalData'],
        [path.join(generatedDir, '../system/sec-assessments/registry.json'), 'secRegistry'],
        [path.join(generatedDir, '../src/data/foodStrategyRollup.generated.json'), 'foodStrategyRollup'],
        [path.join(generatedDir, '../src/data/frameworkQcPublic.ts'), 'frameworkQcPublic'],
      ]);
      for (const scope of ['brs1', 'brs2', 'brs3', 'brs4', 'brs5', 'brs6', 'brs-x', 'rankedFoodSources']) {
        const name = scope === 'rankedFoodSources' ? scope : scope + 'InputMapping';
        sharedData.set(path.join(generatedDir, '../src/data', name + '.generated.json'), name);
      }
      return {
        ...common,
        optimization: {
          splitChunks: {
            cacheGroups: {
              brainGeneratedData: {
                test: module => sharedData.has(module.resource),
                name: module => 'brain-data-' + sharedData.get(module.resource),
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

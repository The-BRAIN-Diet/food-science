import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),webpack=require('webpack');
const plugin=require('../src/plugin/build-memory/index.cjs')();

test('production cap is supported by installed webpack, bounds real module builds, and preserves output',async()=>{
  assert.deepEqual(plugin.configureWebpack({mode:'development'}),{});
  const config=plugin.configureWebpack({mode:'production'});
  assert.deepEqual(config,{parallelism:1});
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'brain-webpack-memory-'));
  try {
    fs.writeFileSync(path.join(dir,'entry.js'),Array.from({length:8},(_,i)=>`import './m${i}.js';`).join('\n'));
    for(let i=0;i<8;i++)fs.writeFileSync(path.join(dir,`m${i}.js`),`console.log(${i});`);
    fs.writeFileSync(path.join(dir,'loader.cjs'),`module.exports=function(source){const done=this.async();setTimeout(()=>done(null,source),10);};`);
    let active=0,peak=0;
    const compiler=webpack({mode:'production',...config,context:dir,entry:'./entry.js',output:{path:path.join(dir,'out'),filename:'bundle.js'},module:{rules:[{test:/\.js$/,use:path.join(dir,'loader.cjs')}]},plugins:[{apply(c){c.hooks.compilation.tap('measure',comp=>{comp.hooks.buildModule.tap('measure',()=>{active++;peak=Math.max(peak,active);});comp.hooks.succeedModule.tap('measure',()=>{active--;});});}}]});
    await new Promise((resolve,reject)=>compiler.run((err,stats)=>compiler.close(closeErr=>err||closeErr||stats.hasErrors()?reject(err||closeErr||new Error(stats.toString())):resolve())));
    assert.equal(peak,1);
    const bundle=fs.readFileSync(path.join(dir,'out/bundle.js'),'utf8');
    for(let i=0;i<8;i++)assert.ok(bundle.includes(`console.log(${i})`));
    const netlify=fs.readFileSync('netlify.toml','utf8');
    assert.match(netlify,/max-old-space-size=4096/);
    assert.match(netlify,/TERSER_PARALLEL = "1"/);
    assert.match(netlify,/SEC_BASE_REF = "ebbc10ed11484192c972952d8c47645bd3c5bf4e"/);
  } finally {fs.rmSync(dir,{recursive:true,force:true});}
});

test('Netlify disables the installed Docusaurus persistent cache without disabling client minification',async()=>{
  const netlify=fs.readFileSync('netlify.toml','utf8');
  assert.match(netlify,/DOCUSAURUS_NO_PERSISTENT_CACHE = "1"/);
  const {createBaseConfig}=require('@docusaurus/core/lib/webpack/base.js');
  const saved=Object.fromEntries(['NODE_ENV','TERSER_PARALLEL','DOCUSAURUS_NO_PERSISTENT_CACHE'].map(k=>[k,process.env[k]]));
  const props={siteDir:process.cwd(),outDir:path.join(os.tmpdir(),'brain-cache-fixture'),generatedFilesDir:path.resolve('.docusaurus-build'),siteConfigPath:path.resolve('docusaurus.config.ts'),baseUrl:'/',routesPaths:['/'],plugins:[],siteMetadata:{docusaurusVersion:require('@docusaurus/core/package.json').version},i18n:{currentLocale:'en'},currentBundler:{name:'webpack',instance:webpack},siteConfig:{staticDirectories:['static'],future:{experimental_router:'browser',experimental_faster:{swcJsLoader:false}},webpack:{jsLoader:'babel'}}};
  try {
    process.env.NODE_ENV='production';process.env.TERSER_PARALLEL='1';
    const create=()=>createBaseConfig({props,isServer:false,minify:true,faster:{},configureWebpackUtils:{getStyleLoaders:()=>[]}});
    delete process.env.DOCUSAURUS_NO_PERSISTENT_CACHE;
    assert.equal((await create()).cache.type,'filesystem');
    process.env.DOCUSAURUS_NO_PERSISTENT_CACHE='1';
    const config=await create();
    assert.equal(config.cache,undefined);
    assert.equal(config.optimization.minimize,true);
    assert.equal(config.optimization.minimizer.find(p=>p.constructor.name==='TerserPlugin').options.parallel,1);
    const compiler=webpack(config);
    assert.equal(compiler.options.cache,false,'Webpack production default must disable cache');
    await new Promise((resolve,reject)=>compiler.close(e=>e?reject(e):resolve()));
  } finally {for(const [k,v] of Object.entries(saved))v===undefined?delete process.env[k]:process.env[k]=v;}
});

test('large global data stays minified and round-trips with bounded string literals', async () => {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'brain-global-data-')));
    try {
        const document = {permalink: '/docs/foods/example', description: ("café ’ µ α 😀 ' \\ \u2028\u2029\n").repeat(20000)};
        const input = {
            'category-listing': {default: {Food: [document], Example: [document]}},
            'ontology-projection': {default: JSON.parse('{"__proto__":{"preserved":true}}')},
        };
        const globalData = path.join(dir, 'globalData.json');
        fs.writeFileSync(globalData, JSON.stringify(input, null, 2));
        fs.writeFileSync(path.join(dir, 'entry.js'), 'module.exports = require("./globalData.json");');
        const config = plugin.configureWebpack({mode: 'production', resolve: {alias: {'@generated': dir}}}, false);
        assert.equal(config.module.rules[0].test(path.join(dir, 'someOtherData.json')), false);
        assert.deepEqual(plugin.configureWebpack({mode: 'production', resolve: {alias: {'@generated': dir}}}, true), {parallelism: 1});
        const TerserPlugin = require('terser-webpack-plugin');
        const compiler = webpack({
            ...config,
            mode: 'production',
            target: 'node',
            context: dir,
            entry: {bundle: './entry.js'},
            output: {path: path.join(dir, 'out'), filename: '[name].cjs', library: {type: 'commonjs2'}},
            optimization: {
                ...config.optimization,
                minimize: true,
                minimizer: [new TerserPlugin({parallel: false, terserOptions: {output: {ascii_only: true}}})],
            },
        });
        const stats = await new Promise((resolve, reject) => {
            compiler.run((err, result) => compiler.close(closeErr => {
                if (err || closeErr || result.hasErrors()) reject(err || closeErr || new Error(result.toString()));
                else resolve(result);
            }));
        });
        const asset = stats.compilation.getAsset('bundle.cjs');
        assert.equal(asset.info.minimized, true);
        const bundle = path.join(dir, 'out', 'bundle.cjs');
        assert.deepEqual(require(bundle), input);
        const dataAsset = stats.compilation.getAssets().find(asset => asset.name.startsWith('brain-data-globalData'));
        assert.ok(dataAsset?.info.minimized, 'The independently emitted data chunk is minified');
        const generated = fs.readFileSync(path.join(dir, 'out', dataAsset.name), 'utf8');
        assert.equal(generated.split('/docs/foods/example').length, 2, 'The same tag document is emitted only once');
        assert.match(generated, /for\(const /, 'Terser must retain the runtime assembly of the bounded parts');
    } finally {
        fs.rmSync(dir, {recursive: true, force: true});
    }
});

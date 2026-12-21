module.exports = {
  title: 'Catalogue gate fixture', url: 'https://fixture.invalid', baseUrl: '/',
  trailingSlash: false, onBrokenLinks: 'ignore',
  presets: [['@docusaurus/preset-classic',{docs:{routeBasePath:'docs',sidebarPath:false},blog:false,theme:{}}]],
  plugins: ['./plugins/catalogue-data.js'],
};

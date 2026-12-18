// Keep Webpack and Terser from escaping the entire generated dataset as one
// JavaScript literal. The browser still receives the same global data object.
const chunkSize = 128 * 1024;

module.exports = function globalDataLoader(source) {
  const json = JSON.stringify(JSON.parse(source));
  const chunks = [];
  for (let offset = 0; offset < json.length; offset += chunkSize) {
    chunks.push(JSON.stringify(json.slice(offset, offset + chunkSize)));
  }
  return `const parts = [\n${chunks.join(',\n')}\n];
let json = "";
for (const part of parts) json += part;
module.exports = JSON.parse(json);
`;
};

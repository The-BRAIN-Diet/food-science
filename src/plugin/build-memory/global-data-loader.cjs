// Keep the generated dataset in bounded literals. The category index stores
// the same document under many tags. Serialize each distinct entry once.
const chunkSize = 128 * 1024;

module.exports = function globalDataLoader(source) {
  const data = JSON.parse(source);
  const documents = [];
  const indexes = new Map();
  const intern = entry => {
    const key = JSON.stringify(entry);
    if (!indexes.has(key)) {
      indexes.set(key, documents.length);
      documents.push(entry);
    }
    return indexes.get(key);
  };

  const categories = data['category-listing']?.default;
  if (categories) {
    for (const [tag, entries] of Object.entries(categories)) {
      categories[tag] = entries.map(intern);
    }
  }

  const json = JSON.stringify([data, documents]);
  const chunks = [];
  for (let offset = 0; offset < json.length; offset += chunkSize) {
    chunks.push(JSON.stringify(json.slice(offset, offset + chunkSize)));
  }

  return `const parts = [\n${chunks.join(',\n')}\n];
let json = "";
for (const part of parts) json += part;
const [data, documents] = JSON.parse(json);
const categories = data["category-listing"]?.default;
if (categories) {
  for (const [tag, indexes] of Object.entries(categories)) {
    categories[tag] = indexes.map(index => documents[index]);
  }
}
module.exports = data;
`;
};

const artifactDirectory = '.brain-build-cache';

exports.onPreBuild = async ({utils}) => {
  await utils.cache.restore(artifactDirectory);
};

exports.onPostBuild = async ({utils}) => {
  await utils.cache.save(artifactDirectory);
};

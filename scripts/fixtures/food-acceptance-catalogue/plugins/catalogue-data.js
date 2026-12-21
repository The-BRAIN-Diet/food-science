module.exports = function () {
  return {
    name:'category-listing',
    async contentLoaded({actions}) {
      actions.setGlobalData({});
      await actions.createData('food-presentation.json',JSON.stringify({foods:{},patternIndex:{}}));
      await actions.createData('recipe-presentation.json',JSON.stringify({recipes:{}}));
    },
  };
};

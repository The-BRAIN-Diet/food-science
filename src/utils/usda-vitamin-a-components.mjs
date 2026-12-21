// USDA SR Legacy April 2018, per 100 g edible portion. Each pair is [µg, food-nutrient row ID].
// Archive SHA-256: b80817294b8850530aaedf2e515c02593b1824f763a0ff356e5c2081643e6fd0
// https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_sr_legacy_food_csv_2018-04.zip
const records = {
  173430: {
    material: "Butter, without salt",
    betaCarotene: [158.0, 1778368],
    alphaCarotene: [0.0, 1778369],
    betaCryptoxanthin: [0.0, 1778370],
    retinol: [671.0, 1778399],
    usdaVitaminARae: [684.0, 1778400],
  },
  171060: {
    material: "Chicken, liver, all classes, raw",
    usdaVitaminARae: [3296.0, 1576556],
    retinol: [3290.0, 1576568],
    betaCarotene: [56.0, 1576657],
    alphaCarotene: [11.0, 1576658],
    betaCryptoxanthin: [11.0, 1576659],
  },
  172184: {
    material: "Egg, yolk, raw, fresh",
    betaCarotene: [88.0, 1674738],
    alphaCarotene: [38.0, 1674739],
    betaCryptoxanthin: [33.0, 1674740],
    retinol: [371.0, 1674745],
    usdaVitaminARae: [381.0, 1674795],
  },
  173412: {
    material: "Butter oil, anhydrous",
    retinol: [824.0, 1776620],
    usdaVitaminARae: [840.0, 1776621],
    betaCryptoxanthin: [0.0, 1776697],
    betaCarotene: [193.0, 1776699],
    alphaCarotene: [0.0, 1776700],
  },
  168421: {
    material: "Kale, raw",
    retinol: [0.0, 1359155],
    betaCryptoxanthin: [27.0, 1359172],
    usdaVitaminARae: [241.0, 1359173],
    betaCarotene: [2873.0, 1359174],
    alphaCarotene: [0.0, 1359175],
  },
  169451: {
    material: "Beef, variety meats and by-products, liver, raw",
    usdaVitaminARae: [4968.0, 1443224],
    betaCryptoxanthin: [13.0, 1443291],
    betaCarotene: [232.0, 1443302],
    alphaCarotene: [11.0, 1443303],
    retinol: [4948.0, 1443304],
  },
  169247: {
    material: "Lettuce, cos or romaine, raw",
    usdaVitaminARae: [436.0, 1426950],
    betaCarotene: [5226.0, 1426951],
    retinol: [0.0, 1426979],
    betaCryptoxanthin: [0.0, 1427025],
    alphaCarotene: [0.0, 1427036],
  },
  168462: {
    material: "Spinach, raw",
    retinol: [0.0, 1362446],
    betaCryptoxanthin: [0.0, 1362489],
    betaCarotene: [5626.0, 1362491],
    alphaCarotene: [0.0, 1362492],
    usdaVitaminARae: [469.0, 1362536],
  },
  169991: {
    material: "Chard, swiss, raw",
    usdaVitaminARae: [306.0, 1485836],
    retinol: [0.0, 1485868],
    betaCryptoxanthin: [0.0, 1485907],
    betaCarotene: [3647.0, 1485909],
    alphaCarotene: [45.0, 1485910],
  },
};

export function usdaVitaminAReferenceAmount(fdcId, raeAmount, material) {
  const record = Object.hasOwn(records, fdcId) ? records[fdcId] : undefined;
  if (!record || record.usdaVitaminARae[0] !== raeAmount ||
      (material !== undefined && record.material !== material)) return null;
  // EFSA DRV for vitamin A, doi:10.2903/j.efsa.2015.4028.
  return record.retinol[0] + record.betaCarotene[0] / 6 +
    (record.alphaCarotene[0] + record.betaCryptoxanthin[0]) / 12;
}

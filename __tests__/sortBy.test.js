const { sortBy } = require("../src/sortBy");

describe("sortBy function", () => {
  const testData = [
    { name: "Shovel", price: 10, inventory: 20, rating: 5 },
    { name: "Gloves", price: 6, inventory: 40, rating: 3 },
    { name: "Ski Mask", price: 12, inventory: 30, rating: 4 },
  ];

  test("sorts products alphabetically by name when using nameAscending", () => {
    const expectedOutput = [
      { name: "Gloves", price: 6, inventory: 40, rating: 3 },
      { name: "Shovel", price: 10, inventory: 20, rating: 5 },
      { name: "Ski Mask", price: 12, inventory: 30, rating: 4 },
    ];

    const actualOutput = sortBy("nameAscending", testData);

    expect(actualOutput).toEqual(expectedOutput);
  });

  test("sorts products by increasing price when using priceAscending", () => {
    const expectedOutput = [
      { name: "Gloves", price: 6, inventory: 40, rating: 3 },
      { name: "Shovel", price: 10, inventory: 20, rating: 5 },
      { name: "Ski Mask", price: 12, inventory: 30, rating: 4 },
    ];

    const actualOutput = sortBy("priceAscending", testData);

    expect(actualOutput).toEqual(expectedOutput);
  });

  test("sorts products by descending rating when using ratingDescending", () => {
    const expectedOutput = [
      { name: "Shovel", price: 10, inventory: 20, rating: 5 },
      { name: "Ski Mask", price: 12, inventory: 30, rating: 4 },
      { name: "Gloves", price: 6, inventory: 40, rating: 3 },
    ];

    const actualOutput = sortBy("ratingDescending", testData);

    expect(actualOutput).toEqual(expectedOutput);
  });
});

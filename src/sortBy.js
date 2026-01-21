function sortBy(criteria, products) {
  const productsCopy = [...products];

  if (criteria === "nameAscending") {
    return productsCopy.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (criteria === "priceAscending") {
    return productsCopy.sort((a, b) => a.price - b.price);
  }

  if (criteria === "ratingDescending") {
    return productsCopy.sort((a, b) => b.rating - a.rating);
  }

  return productsCopy;
}

module.exports = { sortBy };

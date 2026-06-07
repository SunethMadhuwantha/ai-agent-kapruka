function parseProductMarkdown(text) {
  const lines = text.split("\n");
  const products = [];
  let current = null;

  for (let line of lines) {
    const titleMatch = line.match(/^\*\*(\d+)\.\s(.+)\*\*/);
    if (titleMatch) {
      if (current) products.push(current);

      current = {
        name: titleMatch[2],
        id: null,
        price: null,
        stock: null,
        url: null
      };
    }

    const idMatch = line.match(/ID:\s`(.+?)`/);
    if (idMatch && current) current.id = idMatch[1];

    const priceMatch = line.match(/LKR\s([\d,]+)/);
    if (priceMatch && current) {
      current.price = Number(priceMatch[1].replace(/,/g, ""));
    }

    const urlMatch = line.match(/\((https:\/\/[^)]+)\)/);
    if (urlMatch && current) current.url = urlMatch[1];
  }

  if (current) products.push(current);

  return products;
}

module.exports = { parseProductMarkdown };
const { routeUserQuery } = require("./aiRouter");
const { searchProducts, getDeliveryQuote } = require("./kaprukaService");

async function handleChat(message) {
  const route = await routeUserQuery(message);

  if (route.intent === "search_products") {
    const products = await searchProducts(route.query);

    return {
      type: "products",
      products
    };
  }

  if (route.intent === "check_delivery") {
    const delivery = await getDeliveryQuote(route.filters.city);

    return {
      type: "text",
      message: delivery
    };
  }

  return {
    type: "text",
    message: "I can help you find products or check delivery."
  };
}

module.exports = { handleChat };
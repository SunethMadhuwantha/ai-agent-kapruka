const mcpClient = require("../clients/mcpClient");
const { setCache, getCache } = require("../utils/cache");
const { parseProductMarkdown } = require("../utils/mcpParser");

// --------------------
// helper: remove duplicates
// --------------------
function removeDuplicates(products) {
  if (!Array.isArray(products)) return [];

  const seen = new Set();

  return products.filter((p) => {
    if (!p?.id) return false;
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
}

// --------------------
// helper: normalize MCP response
// --------------------
function normalizeMcpResult(result) {
  if (!result) return null;

  // MCP sometimes returns string error message
  if (typeof result === "string") {
    if (result.toLowerCase().includes("no products")) {
      return null;
    }
    return result;
  }

  return result;
}

// --------------------
// SEARCH PRODUCTS
// --------------------
async function searchProducts(query) {
  const cacheKey = `search_${query}`;

  const cached = getCache(cacheKey);
  if (cached) return cached;

  const result = await mcpClient.call("kapruka_search_products", {
    q: query,
    limit: 10,
    in_stock_only: false
  });

  console.log("RAW MCP RESULT:", result);

  // ❗ HANDLE NO DATA / STRING RESPONSE
  if (!result || typeof result !== "string") {
    return [];
  }

  const parsed = parseProductMarkdown(result);

  if (!Array.isArray(parsed)) return [];

  const unique = removeDuplicates(parsed);

  setCache(cacheKey, unique, 60000);

  return unique;
}

// --------------------
// DELIVERY QUOTE
// --------------------
async function getDeliveryQuote(city) {
  const cacheKey = `delivery_${city}`;

  const cached = getCache(cacheKey);
  if (cached) return cached;

  let result;

  try {
    result = await mcpClient.call("kapruka_check_delivery", {
      city
    });
  } catch (err) {
    console.error("Delivery MCP ERROR:", err.message);
    return "Delivery service unavailable";
  }

  setCache(cacheKey, result, 300000);

  return result;
}

module.exports = {
  searchProducts,
  getDeliveryQuote
};
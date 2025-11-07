import axios from "axios";

// CoinGecko (crypto market)
export const fetchCryptoMarkets = async (ids = "bitcoin,ethereum,cardano") => {
  // vs_currency=usd, order and per_page optional
  const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&per_page=100&page=1&sparkline=false`;
  const { data } = await axios.get(url);
  return data; // array of coin objects
};

// exchangerate.host for forex pairs (base -> symbols)
export const fetchForexRates = async (base = "USD", symbols = "EUR,GBP") => {
  const url = `https://api.exchangerate.host/latest?base=${base}&symbols=${symbols}`;
  const { data } = await axios.get(url);
  return data; // { base, date, rates: {EUR:..., GBP:...} }
};

// Example: metal price APIs usually require key; keep as placeholder
export const fetchMetalPrice = async (symbol = "XAU", currency = "USD") => {
  // If you have Metals-API key: https://metals-api.com/
  // Return dummy for MVP or use paid provider
  return { symbol, price: null, note: "requires paid API" };
};

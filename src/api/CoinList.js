export const CoinList = (currency={currency})=>{
    return `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&price_change_percentage=1h&order=market_cap_desc&per_page=99&page=1&sparkline=false&precision=2`;
}
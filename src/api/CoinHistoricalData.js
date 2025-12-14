export const CoinHistoricalData = (id, currency, days)=>{
    return `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=${currency}&days=${days}`
}
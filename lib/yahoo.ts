// @ts-ignore
import yahooFinancePkg from 'yahoo-finance2';

// Handle CJS/ESM interop for the exported class
const YahooFinance = yahooFinancePkg.default || yahooFinancePkg;
const yahooFinance = new YahooFinance({ suppressNotices: ['yahooSurvey'] });

export async function fetchStockQuote(symbol: string) {
    return yahooFinance.quote(symbol);
}

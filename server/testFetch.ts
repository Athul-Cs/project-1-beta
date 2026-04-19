import { fetchAndFilterRSS } from "./rssService";

console.log("Triggering manual RSS scrape override...");
fetchAndFilterRSS().then(() => {
  console.log("Manual test scraper finished execution.");
  process.exit(0);
}).catch(err => {
  console.error("Test failed", err);
  process.exit(1);
});

const db = require("./db-setup");

function getRandomAirport() {
  return db.prepare("SELECT * FROM airports ORDER BY RANDOM() LIMIT 1").get();
}

module.exports = { getRandomAirport };
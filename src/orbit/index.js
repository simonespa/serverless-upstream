const orbit = require('./orbit.json');
const config = require('../config.json');

module.exports = (request, response, next) => {
  setTimeout(() => {
    response.set('Content-Type', 'application/ld+json; charset=utf-8');
    response.set('Content-Length', '145006');
    response.set('Connection', 'keep-alive');
    response.set('Cache-Control', 'max-age=600, stale-while-revalidate=600, stale-if-error=2592000');
    response.set('Content-Language', 'en');
    response.set('Vary', 'Accept, Accept-Language, Accept-Encoding, X-Orb-Variant, X-Feature, X-Forge-Environment');
    response.status(200).json(orbit);
  }, config.timeout);
}

const broadcasts = require('./broadcasts.json');
const config = require('../config.json');

module.exports = (request, response, next) => {
  setTimeout(() => {
    response.set('Access-Control-Allow-Credentials', true);
    response.set('Access-Control-Allow-Headers', 'origin,x-requested-with,accept,authorization,x-api-key,x-authentication-provider,content-type');
    response.set('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
    response.set('Access-Control-Expose-Headers', 'x-polling-interval');
    response.set('Access-Control-Max-Age', 300);
    response.set('Connection', 'keep-alive');
    response.set('Cache-Control', 'public, max-age=60, s-maxage=60, stale-while-revalidate=7200, stale-if-error=7200');
    response.set('Content-Type', 'application/json');
    response.set('Strict-Transport-Security', 'max-age=63072000; includeSubdomains;');
    response.set('Vary', 'Origin,X-international-experience-name,Accept-Encoding');
    response.set('x-polling-interval', '5');
    response.status(200).json(broadcasts);
  }, config.timeout);
}

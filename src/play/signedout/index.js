const play = require('./aod.json');
const { status } = require('../config.json');
const { timeout } = require('../../config.json');

module.exports = (request, response, next) => {
  setTimeout(() => {
    response.set('Access-Control-Allow-Credentials', true);
    response.set('Access-Control-Allow-Headers', 'origin,x-requested-with,accept,authorization,x-api-key,x-authentication-provider,content-type');
    response.set('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
    response.set('Access-Control-Expose-Headers', 'x-polling-interval');
    response.set('Access-Control-Max-Age', 300);
    response.set('Cache-Control', 'public, max-age=300, s-maxage=300, stale-while-revalidate=7200, stale-if-error=7200');
    response.set('Connection', 'keep-alive');
    response.set('Content-Type', 'application/json');
    response.set('Strict-Transport-Security', 'max-age=63072000; includeSubdomains;');
    response.set('Vary', 'Origin,X-international-experience-name,Accept-Encoding');
    response.status(status).json(play);
  }, timeout);
}

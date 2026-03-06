const serverless = require('serverless-http');
const app = require('./app');

module.exports.upstreams = serverless(app);


// 'use strict';

// module.exports.upstreams = function(event, context, callback) {
//   console.log(event); // Contains incoming request data (e.g., query params, headers and more)

//   const response = {
//     statusCode: 200,
//     headers: {
//       'x-custom-header': 'My Header Value',
//     },
//     body: JSON.stringify({ message: 'Hello World!' }),
//   };

//   callback(null, response);
// };

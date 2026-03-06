const express = require('express');
const cors = require('cors');

const orbit = require('./orbit');
const idctaConfig = require('./idctaConfig');
const idctaInit = require('./idctaInit');
const broadcasts = require('./broadcasts');
const tracks = require('./tracks');

const homeSignedOut = require('./home/signedout');
const homeSignedIn = require('./home/signedin');

const mySignedOut = require('./my/signedout');
const mySignedIn = require('./my/signedin');

const playSignedIn = require('./play/signedin');
const playSignedOut = require('./play/signedout');

const musicSignedIn = require('./music/signedin');
const musicSignedOut = require('./music/signedout');

const categories = require('./categories');

const schedules = require('./schedules');
const stations = require('./stations');
const podcasts = require('./podcasts');

const container = require('./container');

const search = require('./search');

const experimentContext = require('./experimentContext');



const app = express();

app.use(cors({
  origin: true
}));

// {
//   origin: ['https://sounds-web.int.api.bbc.co.uk', 'https://localhost.bbc.co.uk']
// }

app.use((req, res, next) => {
  console.log(req.path);
  console.log(req.headers);

  next();
});

app.get('/', (req, res) => {
  res.send(`I'm running`);
});

/**
 * IDCTA
 */
app.get('/idcta/config', idctaConfig);
app.get('/idcta/init', idctaInit);

/**
 * Orbit
 */
app.get('/api', orbit);

/**
 * Radioplayer
 */

app.get('/v2/broadcasts/sub-services/poll/:sid', broadcasts);
app.get('/v2/services/:sid/segments/latest', tracks);

/**
 * /sounds
 */

app.get('/v2/experience/inline/listen/sign-in', homeSignedOut);
app.get('/v2/my/experience/inline/listen', homeSignedIn);

/**
 * /sounds/my/*
 */
app.get('/v2/experience/inline/sounds/sign-in', mySignedOut);
app.get('/v2/my/experience/inline/sounds', mySignedIn);

/**
 * /sounds/music
 */
app.get('/v2/experience/inline/music', musicSignedOut);
app.get('​/v2​/my​/experience​/inline​/music', musicSignedIn);

/**
 * /sounds/podcasts
 */
app.get('/v2/experience/inline/speech', podcasts);
app.get('​/v2​/my​/experience​/inline​/speech', podcasts);

/**
 * /sounds/play/*
 */
app.get('/v2/experience/inline/play/:id', playSignedOut);
app.get('/v2/my/experience/inline/play/:id', playSignedIn);

/**
 * /sounds/categories
 */
app.get('/v2/experience/inline/categories', categories);
app.get('/v2/my/experience/inline/categories', categories);

/**
 * /sounds/schedules/*
 */
app.get('/v2/experience/inline/schedules/:sid/:date?', schedules);

/**
 * /sounds/stations
 */
app.get('/v2/experience/inline/stations', stations);

/**
 * /sounds/:type/:identifier'
 */
app.get('/v2/experience/inline/container/:urn', container);

/**
 * Search
 */
 app.get('/v2/experience/inline/search', search);
 app.get('/v2/my/experience/inline/search', search);

 /**
 * Experiment
 */
 app.get('/v2/experiments/context', experimentContext);


module.exports = app;

// remove by JRT : import jwt from 'express-jwt';
const { expressjwt: jwt } = require("express-jwt");
import config from '../../../config';

/**
 * We are assuming that the JWT will come in a header with the form
 *
 * Authorization: Bearer ${JWT}
 *
 * But it could come in a query parameter with the name that you want like
 * GET https://my-bulletproof-api.com/stats?apiKey=${JWT}
 * Luckily this API follow _common sense_ ergo a _good design_ and don't allow that ugly stuff
 */
const getTokenFromHeader = req => {
  let authHeader = req.headers.authorization;
  if (!authHeader) return null;

  // Remove weird characters added by some browsers
  authHeader = authHeader.replace(/\s+/g, '').toLowerCase();

  let token = null;
  if (authHeader.startsWith('token')) token = authHeader.substring(5);
  else if (authHeader.startsWith('bearer')) token = authHeader.substring(6);

  return token;
};

const isAuth = jwt({
  secret: config.jwtSecret, // The _secret_ to sign the JWTs
  userProperty: 'token', // Use req.token to store the JWT
  getToken: getTokenFromHeader, // How to extract the JWT from the request
  algorithms: ["HS256"],  // Added by JRT
});

export default isAuth;

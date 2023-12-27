// remove by JRT : import jwt from 'express-jwt';
import jwksRsa from "jwks-rsa";
import config from "../../../config";

const {expressjwt: jwt} = require("express-jwt");

/**
 * We are assuming that the JWT will come in a header with the form
 *
 * Authorization: Bearer ${JWT}
 *
 * Extracted token will be stored in req.auth
 */
const getTokenFromHeader = req => {
  if (req.headers.from === config.algavURL) return "ALGAV";

  let authHeader = req.headers.authorization;
  if (!authHeader) throw new Error("You must be logged in to access this route");

  // Remove weird characters added by some browsers
  authHeader = authHeader.replace(/\s+/g, "");

  if (!authHeader.startsWith("Bearer")) throw new Error("Token schema not supported");

  return authHeader.substring(6);
};

const isAuth = jwt({
  secret: jwksRsa.expressJwtSecret({
    cache: true,
    rateLimit: true,
    jwksRequestsPerMinute: 5,
    jwksUri: 'https://dev-5ftvd0oxhbm7r5lu.us.auth0.com/.well-known/jwks.json',
  }),
  audience: 'ByXDMPJRnf34rpvPJe8KTD9cVlVlgxne',
  issuer: 'https://dev-5ftvd0oxhbm7r5lu.us.auth0.com/',
  algorithms: ['RS256'],
  userProperty: 'user',
  getToken: getTokenFromHeader
});

export default isAuth;

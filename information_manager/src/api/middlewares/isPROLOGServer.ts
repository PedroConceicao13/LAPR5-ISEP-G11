/**
 * Check if the request is coming from the Algav server
 *
 * @param req
 * @param res
 * @param next
 */
const isPROLOGServer = (req, res, next) => {
  try {
    if (req.headers["user-agent"] !== "SWI-Prolog") next(new Error("Unauthorized"));

    next();
  } catch (e) {
    return next(e);
  }
}

export default isPROLOGServer;

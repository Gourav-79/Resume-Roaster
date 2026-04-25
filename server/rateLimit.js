const rateLimit = require('express-rate-limit');

const roastLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20, // limit each IP to 20 requests per windowMs
  message: {
    error: "Bas kar beta, kitni baar roast karwayega? (Too many requests, try again in an hour)"
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = { roastLimiter };

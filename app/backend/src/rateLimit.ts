import rateLimit from 'express-rate-limit'

export default rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Za dużo zapytań z tego adresu IP, spróbuj później.',
})

import jwt from 'jsonwebtoken';

const genToken = (user) => {
  const secret = process.env.JWT_SECRET || 'fallback_secret_key_for_development';
  return jwt.sign({ userId: user._id }, secret, { expiresIn: '30d' });
};

export { genToken };
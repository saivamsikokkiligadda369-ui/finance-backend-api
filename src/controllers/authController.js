const service = require('../services/authService');

exports.login = async (req, res, next) => {
  try {
    const result = await service.login(req.body);
    res.json(result);
  } catch (err) { next(err); }
};

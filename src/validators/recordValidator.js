const Joi = require('joi');
exports.createRecordSchema = Joi.object({
  title: Joi.string().required(),
  amount: Joi.number().required(),
  type: Joi.string().valid('income','expense').required()
});

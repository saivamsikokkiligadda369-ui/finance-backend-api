const service = require('../services/recordService');
const { createRecordSchema } = require('../validators/recordValidator');

exports.create = async (req, res, next) => {
  try {
    const { error } = createRecordSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.message });
    const result = await service.createRecord(req.body);
    res.json(result);
  } catch (err) { next(err); }
};

exports.getAll = async (req, res, next) => {
  try {
    const data = await service.getAllRecords();
    res.json(data);
  } catch (err) { next(err); }
};

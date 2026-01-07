import { HTTP_STATUS } from '../constants/httpStatus.js';

export const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, {
    abortEarly: false 
  });

  if (error) {
    const errors = error.details.map((detail) => ({
      field: detail.path[0],
      message: detail.message.replace(/"/g, '')
    }));

    return res
      .status(HTTP_STATUS.BAD_REQUEST)
      .json({ errors });
  }

  next();
};

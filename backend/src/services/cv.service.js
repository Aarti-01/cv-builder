import CV from '../models/cv.model.js';

export const createCV = (data) => CV.create(data);

export const getCVsByUser = (userId) =>
  CV.find({ userId });

export const getCVById = (id) =>
  CV.findById(id);

export const updateCVById = (id, data) =>
  CV.findByIdAndUpdate(id, { $set: data }, { new: true });

export const deleteCVById = (id) =>
  CV.findByIdAndDelete(id);

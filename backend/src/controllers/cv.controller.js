import {
  createCV,
  getCVsByUser,
  getCVById,
  updateCVById,
  deleteCVById
} from '../services/cv.service.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { MESSAGES } from '../constants/messages.js';

export const createCv = async (req, res) => {
  const cv = await createCV({
    ...req.body,
    userId: req.user.id
  });

  res
    .status(HTTP_STATUS.CREATED)
    .json({ message: MESSAGES.CV_CREATED, cv });
};

export const getMyCvs = async (req, res) => {
  const cvs = await getCVsByUser(req.user.id);

  res.json({
    message: MESSAGES.CV_LIST_FETCHED,
    cvs
  });
};

export const getCvDetails = async (req, res) => {
  const cv = await getCVById(req.params.id);

  if (!cv) {
    return res
      .status(HTTP_STATUS.NOT_FOUND)
      .json({ message: MESSAGES.CV_NOT_FOUND });
  }

  res.json({
    message: MESSAGES.CV_FETCHED,
    cv
  });
};

export const updateCv = async (req, res) => {
  const cv = await updateCVById(req.params.id, req.body);

  res.json({
    message: MESSAGES.CV_UPDATED,
    cv
  });
};

export const deleteCv = async (req, res) => {
  await deleteCVById(req.params.id);

  res.json({
    message: MESSAGES.CV_DELETED
  });
};

export const downloadCv = async (req, res) => {
  const cv = await getCVById(req.params.id);

  if (!cv) {
    return res
      .status(HTTP_STATUS.NOT_FOUND)
      .json({ message: MESSAGES.CV_NOT_FOUND });
  }

  res.status(HTTP_STATUS.OK).json({
    message: MESSAGES.CV_DOWNLOADED
  });
};

export const shareCv = async (req, res) => {
  const cv = await getCVById(req.params.id);

  if (!cv) {
    return res
      .status(HTTP_STATUS.NOT_FOUND)
      .json({ message: MESSAGES.CV_NOT_FOUND });
  }

  res.status(HTTP_STATUS.OK).json({
    message: MESSAGES.CV_SHARED
  });
};
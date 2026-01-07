import User from '../models/user.model.js';
import { STATUS } from '../constants/enum.js';

export const findActiveUser = (query) =>
  User.findOne({ ...query, status: STATUS.ACTIVE });

export const findUserByEmail = (email) =>
  User.findOne({ email});

export const createUser = (data) =>
  User.create(data);

export const updateById = (id, data) =>
  User.findByIdAndUpdate(id, { $set: data }, { new: true });

export const getAllUsers = () =>
  User.find({ status: STATUS.ACTIVE });
import {
  findActiveUser,
  findUserByEmail,
  createUser,
  updateById,
  getAllUsers
} from '../services/user.service.js';

import { hashPassword, comparePassword } from '../utils/password.js';
import { generateToken } from '../utils/jwt.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';
import { MESSAGES } from '../constants/messages.js';
import { STATUS } from '../constants/enum.js';

export const register = async (req, res) => {
  const { username, email, password, contactNumber } = req.body;

  const exists = await findUserByEmail(email);
  if (exists) {
    return res
      .status(HTTP_STATUS.BAD_REQUEST)
      .json({ message: MESSAGES.USER_EXISTS });
  }

  await createUser({
    username,
    email,
    contactNumber,
    password: await hashPassword(password)
  });

  res
    .status(HTTP_STATUS.CREATED)
    .json({ message: MESSAGES.REGISTER_SUCCESS });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await findActiveUser({ email });
  if (!user) {
    return res
      .status(HTTP_STATUS.NOT_FOUND)
      .json({ message: MESSAGES.USER_NOT_FOUND });
  }

  const valid = await comparePassword(password, user.password);
  if (!valid) {
    return res
      .status(HTTP_STATUS.UNAUTHORIZED)
      .json({ message: MESSAGES.INVALID_CREDENTIALS });
  }

  const token = generateToken(user._id);

  res.json({
    message: MESSAGES.LOGIN_SUCCESS,
    token,
    user
  });
};

export const getUsers = async (_, res) => {
  const users = await getAllUsers();
  res.json(users);
};

export const updateUser = async (req, res) => {
  const user = await updateById(req.params.id, req.body);
  res.json(user);
};

export const deleteUser = async (req, res) => {
  await updateById(req.params.id, { status: STATUS.ARCHIVED });
  res.json({ message: MESSAGES.USER_ARCHIVED });
};


export const getProfile = async (req, res) => {
  const user = await findActiveUser({ _id: req.user.id });

  if (!user) {
    return res
      .status(HTTP_STATUS.NOT_FOUND)
      .json({ message: MESSAGES.USER_NOT_FOUND });
  }

  res.json({
    id: user._id,
    username: user.username,
    email: user.email,
    contactNumber: user.contactNumber,
    provider: user.provider,
    status: user.status,
    createdAt: user.createdAt
  });
};

export const oauthSuccess = async (req, res) => {
  try {
    const token = generateToken(req.user._id);

    const clientUrl = process.env.CLIENT_URL || "http://localhost:3000";

    return res.redirect(
      `${clientUrl}/oauth-success?token=${token}`
    );
  } catch (error) {
    return res.redirect(
      `${process.env.CLIENT_URL || "http://localhost:3000"}/login?error=oauth`
    );
  }
};

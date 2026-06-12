import jwt from "jsonwebtoken";
import { config } from "../lib/config.js";

const login = async (username, password) => {
  if (username !== "admin" || password !== "1234") {
    throw { code: 400, message: "Usuario o contraseña incorrecta" };
  }

  const token = jwt.sign({ username }, config.jwt.secret);
  return { token };
};

export const authService = {
  login,
};

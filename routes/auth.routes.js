import { Router } from "express";
import { authService } from "../services/auth.service.js";
import { loginSchema } from "../schemas/auth.schema.js";
import { validateBody } from "../middlewares/validate.middleware.js";

const router = Router();

router.post("/", validateBody(loginSchema), async (req, res) => {
  try {
    const { username, password } = req.validatedBody;
    const { token } = await authService.login(username, password);
    res.json({ token });
  } catch (error) {
    if (error.code) {
      return res.status(error.code).json({ message: error.message });
    }
    console.error("Error en POST /login:", error.message);
    res.status(500).json({ message: "Error al iniciar sesión" });
  }
});

export default router;

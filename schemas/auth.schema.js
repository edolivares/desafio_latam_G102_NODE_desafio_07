import { z } from "zod";

export const loginSchema = z.object({
  username: z
    .string({ message: "El username es obligatorio" })
    .min(1, "El username es obligatorio"),
  password: z
    .string({ message: "La contraseña es obligatoria" })
    .min(1, "La contraseña es obligatoria"),
});

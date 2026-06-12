import { z } from "zod";

export const jugadorSchema = z.object({
  name: z
    .string({ message: "El nombre del jugador es obligatorio" })
    .min(1, "El nombre del jugador es obligatorio")
    .max(250, "El nombre del jugador no puede superar 250 caracteres"),
  position: z
    .number({ message: "La posición es obligatoria y debe ser un número" })
    .int("La posición debe ser un número entero")
    .min(1, "La posición no es válida"),
});

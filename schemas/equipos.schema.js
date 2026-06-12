import { z } from "zod";

export const equipoSchema = z.object({
  name: z
    .string({ message: "El nombre del equipo es obligatorio" })
    .min(1, "El nombre del equipo es obligatorio")
    .max(250, "El nombre del equipo no puede superar 250 caracteres"),
});

export const teamParamsSchema = z.object({
  teamID: z.coerce
    .number({ message: "El ID del equipo debe ser numérico" })
    .int("El ID del equipo debe ser un número entero")
    .positive("El ID del equipo debe ser un número positivo"),
});

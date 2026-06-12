import { Router } from "express";
import { equiposService } from "../services/equipos.service.js";
import { jugadoresService } from "../services/jugadores.service.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { validateBody, validateParams } from "../middlewares/validate.middleware.js";
import { equipoSchema, teamParamsSchema } from "../schemas/equipos.schema.js";
import { jugadorSchema } from "../schemas/jugadores.schema.js";

const router = Router();

// GET /equipos
router.get("/", async (req, res) => {
  try {
    const equipos = await equiposService.getTeams();
    res.json(equipos);
  } catch (error) {
    console.error("Error en GET /equipos:", error.message);
    res.status(500).json({ message: "Error al obtener los equipos" });
  }
});

// POST /equipos
router.post("/", authMiddleware, validateBody(equipoSchema), async (req, res) => {
  try {
    await equiposService.addTeam(req.validatedBody);
    res.status(201).json({ message: "Equipo agregado con éxito" });
  } catch (error) {
    console.error("Error en POST /equipos:", error.message);
    res.status(500).json({ message: "Error al agregar el equipo" });
  }
});

// GET /equipos/:teamID/jugadores
router.get("/:teamID/jugadores", validateParams(teamParamsSchema), async (req, res) => {
  try {
    const { teamID } = req.validatedParams;
    const jugadores = await jugadoresService.getPlayers(teamID);
    res.json(jugadores);
  } catch (error) {
    console.error("Error en GET /equipos/:teamID/jugadores:", error.message);
    res.status(500).json({ message: "Error al obtener los jugadores" });
  }
});

// POST /equipos/:teamID/jugadores
router.post("/:teamID/jugadores", authMiddleware, validateParams(teamParamsSchema), validateBody(jugadorSchema), async (req, res) => {
  try {
    const { teamID } = req.validatedParams;
    const jugador = req.validatedBody;
    await jugadoresService.addPlayer({ jugador, teamID });
    res.status(201).json({ message: "Jugador agregado con éxito" });
  } catch (error) {
    console.error("Error en POST /equipos/:teamID/jugadores:", error.message);
    res.status(500).json({ message: "Error al agregar el jugador" });
  }
});

export default router;

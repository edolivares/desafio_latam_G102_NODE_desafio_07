import { jest } from "@jest/globals";
import request from "supertest";
import jwt from "jsonwebtoken";

jest.unstable_mockModule("../services/equipos.service.js", () => ({
  equiposService: {
    getTeams: jest.fn(),
    addTeam: jest.fn(),
  },
}));

jest.unstable_mockModule("../services/jugadores.service.js", () => ({
  jugadoresService: {
    getPlayers: jest.fn(),
    addPlayer: jest.fn(),
  },
}));

jest.unstable_mockModule("../services/auth.service.js", () => ({
  authService: {
    login: jest.fn(),
  },
}));

const { default: app } = await import("../app.js");
const { equiposService } = await import("../services/equipos.service.js");
const { jugadoresService } = await import("../services/jugadores.service.js");
const { authService } = await import("../services/auth.service.js");
const { config } = await import("../lib/config.js");

describe("FutScript API Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("GET /equipos", () => {
    it("should return an Array and a 200 status code", async () => {
      equiposService.getTeams.mockResolvedValue([
        { id: 1, name: "Real Madrid" },
        { id: 2, name: "Barcelona" },
      ]);

      const response = await request(app).get("/equipos");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body).toHaveLength(2);
      expect(equiposService.getTeams).toHaveBeenCalledTimes(1);
    });
  });

  describe("POST /login", () => {
    it("should return an Object with JWT token when correct credentials are sent", async () => {
      authService.login.mockResolvedValue({ token: "mock.jwt.token" });

      const response = await request(app)
        .post("/login")
        .send({ username: "admin", password: "1234" });

      expect(response.status).toBe(200);
      expect(typeof response.body).toBe("object");
      expect(response.body).toHaveProperty("token", "mock.jwt.token");
      expect(authService.login).toHaveBeenCalledWith("admin", "1234");
    });

    it("should return 400 when incorrect credentials are sent", async () => {
      authService.login.mockRejectedValue({
        code: 400,
        message: "Usuario o contraseña incorrecta",
      });

      const response = await request(app)
        .post("/login")
        .send({ username: "admin", password: "wrong" });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty("message", "Usuario o contraseña incorrecta");
    });
  });

  describe("POST /equipos/:teamID/jugadores", () => {
    it("should return 201 when adding a player with a valid token", async () => {
      const mockPlayer = { name: "Karim Benzema", position: 1 };
      const token = jwt.sign({ username: "admin" }, config.jwt.secret);

      jugadoresService.addPlayer.mockResolvedValue({
        id: 1,
        id_equipo: 4,
        name: "Karim Benzema",
        position: 1,
      });

      const response = await request(app)
        .post("/equipos/4/jugadores")
        .set("Authorization", `Bearer ${token}`)
        .send(mockPlayer);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty("message", "Jugador agregado con éxito");
      expect(jugadoresService.addPlayer).toHaveBeenCalledWith({
        jugador: mockPlayer,
        teamID: 4,
      });
    });

    it("should return 400 when teamID parameter is invalid", async () => {
      const mockPlayer = { name: "Karim Benzema", position: 1 };
      const token = jwt.sign({ username: "admin" }, config.jwt.secret);

      const response = await request(app)
        .post("/equipos/hola/jugadores")
        .set("Authorization", `Bearer ${token}`)
        .send(mockPlayer);

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty("message", "Error de validación en parámetros");
    });

    it("should return 401 when adding a player without a token", async () => {
      const mockPlayer = { name: "Karim Benzema", position: 1 };

      const response = await request(app)
        .post("/equipos/4/jugadores")
        .send(mockPlayer);

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty("message", "Token no proporcionado");
    });
  });
});

import { pool } from "../lib/database.js";

const getTeams = async () => {
  const query = "SELECT id, name FROM equipos";
  try {
    const { rows } = await pool.query(query);
    return rows;
  } catch (error) {
    console.error("Error al obtener equipos:", error.message);
    throw error;
  }
};

const addTeam = async ({ name }) => {
  const query = "INSERT INTO equipos (name) VALUES ($1) RETURNING id, name";
  const values = [name];
  try {
    const { rows } = await pool.query(query, values);
    return rows[0];
  } catch (error) {
    console.error("Error al agregar equipo:", error.message);
    throw error;
  }
};

export const equiposService = {
  getTeams,
  addTeam,
};

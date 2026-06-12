import { pool } from "../lib/database.js";

const getPlayers = async (teamID) => {
  const query = `
    SELECT j.name, p.name AS posicion 
    FROM jugadores j 
    INNER JOIN posiciones p ON j.position = p.id 
    WHERE j.id_equipo = $1
  `;
  const values = [teamID];
  try {
    const { rows } = await pool.query(query, values);
    return rows;
  } catch (error) {
    console.error("Error al obtener jugadores:", error.message);
    throw error;
  }
};

const addPlayer = async ({ jugador, teamID }) => {
  const { name, position } = jugador;
  const query = `
    INSERT INTO jugadores (id_equipo, name, position) 
    VALUES ($1, $2, $3) 
    RETURNING id, id_equipo, name, position
  `;
  const values = [teamID, name, position];
  try {
    const { rows } = await pool.query(query, values);
    return rows[0];
  } catch (error) {
    console.error("Error al agregar jugador:", error.message);
    throw error;
  }
};

export const jugadoresService = {
  getPlayers,
  addPlayer,
};

import {pool} from '../db.js';

export const getUsuarios = async (req, res) =>{
    try{
        const result = await pool.query('SELECT * FROM dbo.usuario');
        res.json(result.rows);
    } catch (error){
        res.status(500).json({ error: error.message });
    }
};

export const getClientById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('SELECT * FROM dbo.usuario WHERE id = $1', [id]);
            if (result.rows.length === 0){
                return res.status(400).json({ error: 'Cliente no encontrado' });
            }
            res.json(result.rows[0]);
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
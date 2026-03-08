const db = require('../db');

class Note {
  static async create({ title, content }) {
    const [result] = await db.execute(
      'INSERT INTO notes (title, content) VALUES (?, ?)',
      [title, content]
    );
    return this.findById(result.insertId);
  }

  static async findById(id) {
    const [rows] = await db.execute('SELECT * FROM notes WHERE id = ?', [id]);
    return rows[0];
  }

  static async findAll() {
    const [rows] = await db.execute('SELECT * FROM notes');
    return rows;
  }

  static async update(id, { title, content }) {
    await db.execute(
      'UPDATE notes SET title = ?, content = ? WHERE id = ?',
      [title, content, id]
    );
    return this.findById(id);
  }

  static async delete(id) {
    await db.execute('DELETE FROM notes WHERE id = ?', [id]);
    return true;
  }
}

module.exports = Note;
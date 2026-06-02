const db = require('../config/db');


const createEvent = (name, date, location, description) => {
    const newEvent = { name, date, location, description };
    return new Promise((resolve, reject) => {
        db.query('INSERT INTO events SET ?', newEvent, (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve({ id: result.insertId, ...newEvent });
            }
        });
    });
};

const registerToEvent = (eventId, name, email) => {
    const newRegistration = { eventId, name, email };
    return new Promise((resolve, reject) => {
        db.query('INSERT INTO registrations SET ?', newRegistration, (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve({ id: result.insertId, ...newRegistration });
            }
        });
    });
};

 const getAllEvents = () => {
    return new Promise((resolve, reject) => {
        const sql = 'SELECT * FROM events';
        db.query(sql, (err, results) => {
            if (err) {
                return reject(err);
            }
            resolve(results); 
        });
    });
};

 const getEventByRegisterCount = (eventId) => {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT e.*, COUNT(r.id) as registerCount 
            FROM events e
            LEFT JOIN registrations r ON e.id = r.eventId
            WHERE e.id = ?
            GROUP BY e.id
        `;

        db.query(sql, [eventId], (err, results) => {
            if (err) return reject(err);
            if (results.length === 0 || results[0].id === null) {
                return reject(new Error('Event not found'));
            }
            resolve(results[0]);
        });
    });
};

module.exports = {
    getAllEvents,
    createEvent,
    registerToEvent,
    getEventByRegisterCount,
};

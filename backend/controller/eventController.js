const eventModel = require('../models/eventModel');


const createEvent = (req, res) => {
    const { name, date, location, description } = req.body;
    try {
        const newEvent = eventModel.createEvent(name, date, location, description);
        res.status(201).json({
            message: 'Event created successfully',
            event: newEvent,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const registerToEvent = (req, res) => {
    const eventId = parseInt(req.params.id);
    const { name, email } = req.body;
    try {
        const newRegistration = eventModel.registerToEvent(eventId, name, email);
        res.status(201).json({
            message: 'Registered to event successfully',
            registration: newRegistration,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getAllEvents = async (req, res) => {
    try {
        const events = await eventModel.getAllEvents(); 
        res.json(events); 
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getEventByRegisterCount = async (req, res) => {
    const eventId = parseInt(req.params.id);
    try {
        const eventDetails = await eventModel.getEventByRegisterCount(eventId);
        
        if (!eventDetails) {
            return res.status(404).json({ message: "Event not found" });
        }

        res.json(eventDetails);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getAllEvents,
    createEvent,
    registerToEvent,
    getEventByRegisterCount,
};
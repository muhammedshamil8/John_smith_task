
const API_BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:5000/api';

export const createEvent = async (eventData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/events`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(eventData),
        });
        return await response.json();
    } catch (error) {
        console.error('Error creating event:', error);
        throw error;
    }
};

export const registerToEvent = async (eventId, registrationData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/events/${eventId}/registrations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(registrationData),
        });
        return await response.json();
    } catch (error) {
        console.error('Error registering to event:', error);
        throw error;
    }
}
export const getAllEvents = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/events`);
        return await response.json();
    } catch (error) {
        console.error('Error fetching events:', error);
        throw error;
    }
}


export const getEventByRegisterCount = async (eventId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/events/${eventId}`);
        return await response.json();
    } catch (error) {
        console.error('Error fetching event details:', error);
        throw error;
    }
}

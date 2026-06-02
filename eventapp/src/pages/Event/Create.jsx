import React , {useState } from 'react'
import { createEvent } from '../../services/apiClient'

const CreateEventPage = () => {
    const [eventData, setEventData] = useState({
        name: '',
        date: '',
        location: '',
        description: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);

    
    const handleCreateEvent = async () => {
        setLoading(true);
        setError(null);
        // validation
        if (!eventData.name) {
            setError('Event name is required');
            setLoading(false);
            return;
        } else if (eventData.name.length < 3) {
            setError('Event name must be at least 3 characters long');
            setLoading(false);
            return;
        }else if (!eventData.date) {
            setError('Event date is required');
            setLoading(false);
            return;
        } else if (new Date(eventData.date) < new Date()) {
            setError('Event date must be in the future');
            setLoading(false);
            return;
        } else if (!eventData.location) {
            setError('Event location is required');
            setLoading(false);
            return;
        } else if (eventData.location.length < 3) {
            setError('Event location must be at least 3 characters long');
            setLoading(false);
            return;
        } else if (!eventData.description) {
            setError('Event description is required');
            setLoading(false);
            return;
        } else if (eventData.description.length < 10) {
            setError('Event description must be at least 10 characters long');
            setLoading(false);
            return;
        }
        try {
            const response = await createEvent(eventData);
            console.log('Event created:', response);
            setSuccessMessage('Event created successfully');
        } catch (error) {
            console.error('Error creating event:', error);
            setLoading(false);
        } finally {
            setLoading(false);
            // reset form
            setEventData({
                name: '',
                date: '',
                location: '',
                description: '',
            });
        }
    }

    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-2xl font-bold mb-4">Create Event</h1>
            {successMessage && <p className="text-green-500">{successMessage}</p>}
            {error && <p className="text-red-500">{error}</p>}  
            <form className="flex flex-col space-y-4 w-full max-w-md">
                <label htmlFor="eventName" className="font-medium">Event Name</label>
                <input
                    id="eventName"
                    className="border p-2 rounded"
                    type="text"
                    placeholder="Event Name"
                    value={eventData.name}
                    onChange={(e) => setEventData({ ...eventData, name: e.target.value })}
                />
                    <label htmlFor="eventDate" className="font-medium">Event Date</label>   
                <input
                    id="eventDate"
                    className="border p-2 rounded"
                    type="date"
                    value={eventData.date}
                    onChange={(e) => setEventData({ ...eventData, date: e.target.value })}
                />
                    <label htmlFor="eventLocation" className="font-medium">Event Location</label>
                <input
                    id="eventLocation"
                    className="border p-2 rounded"
                    type="text"
                    placeholder="Location"
                    value={eventData.location}
                    onChange={(e) => setEventData({ ...eventData, location: e.target.value })}
                />
                <label htmlFor="eventDescription" className="font-medium">Event Description</label>
                <textarea
                    id="eventDescription"
                    className="border p-2 rounded"
                    placeholder="Description"
                    value={eventData.description}
                    onChange={(e) => setEventData({ ...eventData, description: e.target.value })}
                />
                <button disabled={loading} className="bg-blue-500 text-white p-2 rounded" type="button" onClick={handleCreateEvent}>
                    {loading ? 'Creating...' : 'Create Event'}
                </button>
            </form>
        </div>
    )
}

export default CreateEventPage;
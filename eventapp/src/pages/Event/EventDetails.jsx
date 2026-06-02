import React , {useState, useEffect} from 'react'
import { getEventByRegisterCount , getAllEvents } from '../../services/apiClient'

const EventDetailsPage = () => {
    const [eventDetails, setEventDetails] = useState(null);
       const [loading, setLoading] = useState(false);
        const [error, setError] = useState(null);
        const [eventId, setEventId] = useState(1); 
        const [events, setEvents] = useState([]);

    
    useEffect(() => {

        const fetchAllEvents = async () => {
            setLoading(true);
            try {
                const events = await getAllEvents();
                if (events.length > 0) {
                    setEventId(events[0].id); 
                }
                setEvents(events);
            } catch (error) {
                console.error('Error fetching events:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchAllEvents();
    }, []);

     const fetchEventDetails = async (eventID) => {
            setLoading(true);
            setError(null);
            try {
                const response = await getEventByRegisterCount(eventID);
                setEventDetails(response);
            } catch (error) {
                console.error('Error fetching event details:', error);
                setError('Error fetching event details');
            } finally {
                setLoading(false);  
            }
        };
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className='text-2xl font-bold mb-4'>
                {eventDetails ? `Event Details for ${eventDetails.name}` : 'Select an Event to View Details'}
            </h1>
            {loading && <p className="text-blue-500">Loading...</p>}
            {error && <p className="text-red-500">{error}</p>}

                <select className="border p-2 rounded mb-4" value={eventId} onChange={(e) => {  
                    setEventId(e.target.value);
                    fetchEventDetails(e.target.value);
                }}>
                    <option value="" disabled>Select an event</option>
                    {events && events.map((event) => (
                        <option key={event.id} value={event.id}>
                            {event.name}
                        </option>
                    ))}
                </select>
                    
            
            {eventDetails && (
                <div className="border p-4 rounded w-full max-w-md bg-gray-100 flex flex-col space-y-2">
                    <p className="font-bold">Name: {eventDetails.name}</p>
                    <p className="font-bold">Description:{eventDetails.description}</p>
                    <p className="font-bold">Register Count:{eventDetails.registerCount}</p>
                </div>
            )}
        </div>
    )
}

export default EventDetailsPage;
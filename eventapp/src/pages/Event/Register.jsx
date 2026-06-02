import React , {useState , useEffect} from 'react'
import { registerToEvent , getAllEvents } from '../../services/apiClient'

// need to choose event id from event details page and pass it to this page to register to that event


const RegisterToEventPage = () => {
    const [registrationData, setRegistrationData] = useState({
        name: '',
        email: '',
    });
    const [eventId, setEventId] = useState("");
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);


    useEffect(() => {
        const fetchEvents = async () => {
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
        fetchEvents();
    }, []);
    const handleEventIdChange = (e) => {
        setEventId(e.target.value);
    }

    const handleRegisterToEvent = async () => {
        // validation
        if (!registrationData.name) {
            setError('Name is required');
            setLoading(false);
            return;
        } else if (registrationData.name.length < 3) {
            setError('Name must be at least 3 characters long');
            setLoading(false);
            return;
        } else if (!registrationData.email) {
            setError('Email is required');
            setLoading(false);
            return;
        } else if (!/\S+@\S+\.\S+/.test(registrationData.email)) {
            setError('Email is invalid');
            setLoading(false);
            return;
        }
        try {
            const response = await registerToEvent(eventId, registrationData);
            console.log('Registered to event:', response);
            setSuccessMessage('Successfully registered to event');
        } catch (error) {
            console.error('Error registering to event:', error);
            setError('Error registering to event');
        } finally {
            setLoading(false);
            // reset form
            setRegistrationData({
                name: '',
                email: '',
            });
        }
    }


    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className='text-2xl font-bold mb-4'>Register To Event</h1>
            {successMessage && <p className="text-green-500">{successMessage}</p>}
            {error && <p className="text-red-500">{error}</p>}
            <form className="flex flex-col space-y-4 w-full max-w-md">
                <label htmlFor="eventSelect" className="font-medium">Select Event</label>
                <select id="eventSelect" className="border p-2 rounded" value={eventId} onChange={handleEventIdChange}>
                 {events && events?.map((event) => (
                        <option key={event.id} value={event.id}>
                            {event.name}
                        </option>
                    ))}
                </select>
                <label htmlFor="name" className="font-medium">Name</label>
                <input
                    id="name"
                    className="border p-2 rounded"
                    type="text"
                    placeholder="Name"
                    value={registrationData.name}
                    onChange={(e) => setRegistrationData({ ...registrationData, name: e.target.value })}
                />
                <label htmlFor="email" className="font-medium">Email</label>
                <input
                    id="email"
                    className="border p-2 rounded"
                    type="email"
                    placeholder="Email"
                    value={registrationData.email}
                    onChange={(e) => setRegistrationData({ ...registrationData, email: e.target.value })}
                />
                <button disabled={loading} className="bg-blue-500 text-white p-2 rounded" type="button" onClick={handleRegisterToEvent}>
                    {loading ? 'Registering...' : 'Register'}
                </button>
            </form>
        </div>
    )
}

export default RegisterToEventPage;
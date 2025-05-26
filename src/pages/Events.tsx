
import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Calendar, MapPin, Users } from 'lucide-react';

const Events = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingEvents = [
    {
      id: 1,
      title: 'APU Nepal Alumni Annual Gathering 2024',
      date: 'March 15, 2024',
      time: '6:00 PM - 9:00 PM',
      location: 'Hotel Yak & Yeti, Kathmandu',
      attendees: 85,
      description: 'Join us for our biggest event of the year! Networking, cultural program, and dinner.',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      title: 'Career Development Workshop',
      date: 'February 28, 2024',
      time: '2:00 PM - 5:00 PM',
      location: 'Virtual Event',
      attendees: 45,
      description: 'Professional development session focusing on international career opportunities.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  const pastEvents = [
    {
      id: 3,
      title: 'Cultural Exchange Night 2023',
      date: 'December 10, 2023',
      location: 'Patan Museum',
      attendees: 60,
      description: 'A wonderful evening celebrating Nepali culture with APU traditions.',
      image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 4,
      title: 'Professional Networking Breakfast',
      date: 'October 22, 2023',
      location: 'Soaltee Crowne Plaza',
      attendees: 35,
      description: 'Morning networking session with industry leaders and APU alumni.',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  const currentEvents = activeTab === 'upcoming' ? upcomingEvents : pastEvents;

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="bg-gradient-to-r from-red-800 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Events</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Connect, learn, and grow together through our community events
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-6 py-2 rounded-md font-semibold transition-all ${
                activeTab === 'upcoming'
                  ? 'bg-red-600 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Upcoming Events
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-6 py-2 rounded-md font-semibold transition-all ${
                activeTab === 'past'
                  ? 'bg-red-600 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Past Events
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {currentEvents.map((event) => (
            <div key={event.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img 
                src={event.image} 
                alt={event.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar size={16} className="mr-2" />
                    <span className="text-sm">{event.date}</span>
                    {(event as any).time && <span className="text-sm ml-2">• {(event as any).time}</span>}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin size={16} className="mr-2" />
                    <span className="text-sm">{event.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users size={16} className="mr-2" />
                    <span className="text-sm">{event.attendees} attendees</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{event.description}</p>
                
                {activeTab === 'upcoming' && (
                  <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-semibold transition-colors">
                    Register Now
                  </button>
                )}
                
                {activeTab === 'past' && (
                  <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 rounded-full font-semibold transition-colors">
                    View Photos
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {activeTab === 'upcoming' && (
          <div className="mt-16 bg-gradient-to-r from-red-50 to-blue-50 p-8 rounded-lg text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Want to Organize an Event?</h3>
            <p className="text-gray-600 mb-6">
              Have an idea for a community event? We'd love to hear from you and help make it happen!
            </p>
            <a 
              href="/contact" 
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold transition-colors"
            >
              Contact Our Team
            </a>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Events;

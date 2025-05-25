
import { Calendar, Users, Star, UserPlus } from 'lucide-react';

const QuickLinks = () => {
  const links = [
    {
      title: 'Upcoming Events',
      description: 'Join our networking events and cultural gatherings',
      icon: Calendar,
      href: '/events',
      color: 'bg-red-100 text-red-600'
    },
    {
      title: 'Join Our Community',
      description: 'Become a member and connect with fellow alumni',
      icon: UserPlus,
      href: '/join',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Alumni Spotlight',
      description: 'Read inspiring stories from our community',
      icon: Star,
      href: '/spotlight',
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      title: 'About Our Chapter',
      description: 'Learn about our mission and leadership team',
      icon: Users,
      href: '/about',
      color: 'bg-green-100 text-green-600'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get Connected</h2>
          <p className="text-xl text-gray-600">Explore what our community has to offer</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className={`w-12 h-12 rounded-lg ${link.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <link.icon size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{link.title}</h3>
              <p className="text-gray-600">{link.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickLinks;

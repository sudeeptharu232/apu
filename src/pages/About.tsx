
import Header from '../components/Header';
import Footer from '../components/Footer';

const About = () => {
  const leadership = [
    {
      name: 'Rajesh Sharma',
      position: 'President',
      year: 'Class of 2018',
      major: 'International Business',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Priya Thapa',
      position: 'Vice President',
      year: 'Class of 2019',
      major: 'International Relations',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Amit Gurung',
      position: 'Secretary',
      year: 'Class of 2020',
      major: 'Computer Science',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="bg-gradient-to-r from-red-800 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">About Our Chapter</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Building bridges between Nepal and the world through APU's global network
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-4">
                The APU Alumni Association Nepal Chapter was established in 2015 by a group of 
                passionate APU graduates who recognized the need to maintain and strengthen 
                connections among Nepali alumni worldwide.
              </p>
              <p className="mb-4">
                Since our inception, we have grown into a vibrant community of over 200 members 
                spanning multiple continents, all united by our shared APU experience and 
                commitment to making a positive impact in Nepal and beyond.
              </p>
              <p>
                Our chapter serves as a bridge between the rich cultural heritage of Nepal 
                and the international perspective gained at APU, fostering opportunities 
                for personal and professional growth.
              </p>
            </div>
          </div>
          
          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Mission & Vision</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-red-700 mb-2">Our Mission</h4>
                <p className="text-gray-600">
                  To foster lifelong connections among APU alumni in Nepal and support 
                  future generations of globally-minded Nepali students through mentorship, 
                  networking, and collaborative opportunities.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-blue-700 mb-2">Our Vision</h4>
                <p className="text-gray-600">
                  To be the premier platform connecting APU-Nepal alumni worldwide, 
                  driving positive change in Nepal while maintaining strong ties to 
                  our alma mater and its values.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-red-600 font-semibold mb-2">{member.position}</p>
                  <p className="text-gray-600 text-sm mb-1">{member.year}</p>
                  <p className="text-gray-600 text-sm">{member.major}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-50 to-blue-50 p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Connect with APU Global</h3>
          <p className="text-gray-600 mb-6">
            We are proud to be part of the larger APU Alumni Association worldwide. 
            Stay connected with the global APU community.
          </p>
          <a 
            href="https://www.apu.ac.jp/en/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold transition-colors"
          >
            Visit APU Global Alumni
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;

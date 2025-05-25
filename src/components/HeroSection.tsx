
import { ArrowDown } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-red-900 via-red-800 to-blue-900">
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
        }}
      ></div>
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          APU Alumni Nepal
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90 animate-fade-in">
          Welcome to the official website of APU Alumni Association – Nepal Chapter. 
          A community of change-makers, dreamers, and global citizens from Nepal, 
          united by our APU experience.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
          <a 
            href="/join" 
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Join Our Community
          </a>
          <a 
            href="/events" 
            className="border-2 border-white text-white hover:bg-white hover:text-red-800 px-8 py-3 rounded-full font-semibold transition-all duration-300"
          >
            Upcoming Events
          </a>
        </div>
        <div className="mt-12 animate-bounce">
          <ArrowDown size={32} className="mx-auto text-white opacity-70" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

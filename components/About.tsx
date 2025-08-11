"use client"
import React, { useState, useEffect } from 'react';

const AboutMe = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Replace with your actual photos
  const photos = [
    "https://images.unsplash.com/photo-1494790108755-2616b612b647?w=400&h=600&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=600&fit=crop&crop=face", 
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&crop=face"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % photos.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [photos.length]);

  return (
    <section className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Retro Grid Background */}
      <div className="absolute inset-0 bg-black">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            backgroundPosition: "0 0, 0 0",
          }}
        />
        {/* Subtle animated dots */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white opacity-10 animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-20">
        {/* Title */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-center mb-20 text-white tracking-wide">
          About Me
        </h1>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center max-w-6xl mx-auto">
          {/* Left Side - Content */}
          <div className="space-y-8 lg:pr-8">
            <div className="space-y-6">
              <p className="text-lg sm:text-xl text-gray-400 leading-relaxed">
                Yashasvee is a self-taught designer, currently working at Zoho.
              </p>

              <p className="text-lg sm:text-xl text-gray-400 leading-relaxed">
                Born and raised in Lucknow, living in Chennai, she galavants everywhere in between.
              </p>

              <p className="text-lg sm:text-xl text-gray-400 leading-relaxed">
                She enjoys art and is also an amateur photographer who's always taking shots of beautiful things. She is a swiftie, a cat lover, she is into mirror selfies and she loves purple.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <button className="px-8 py-4 bg-white text-black rounded-full font-medium text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105">
                Say Hi
              </button>
              <button className="px-8 py-4 bg-transparent border border-gray-600 text-white rounded-full font-medium text-lg hover:border-gray-400 hover:bg-gray-900 transition-all duration-300 hover:scale-105">
                View Resume
              </button>
            </div>
          </div>

          {/* Right Side - Animated Photo */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Main Photo Container */}
              <div className="relative w-80 h-96 sm:w-96 sm:h-[480px] rounded-3xl overflow-hidden shadow-2xl">
                {photos.map((photo, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                      index === currentImageIndex
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-105'
                    }`}
                  >
                    <img
                      src={photo}
                      alt={`About me photo ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
                
                {/* Subtle border glow */}
                <div className="absolute inset-0 rounded-3xl ring-1 ring-white/10" />
              </div>

              {/* Polaroid-style border effect */}
              <div className="absolute -inset-4 bg-gradient-to-br from-white/5 to-transparent rounded-3xl -z-10" />
              
              {/* Image Indicators */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
                {photos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentImageIndex
                        ? 'bg-white scale-125'
                        : 'bg-gray-600 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
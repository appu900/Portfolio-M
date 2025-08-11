import React from 'react';


// @ts-ignore
const Polaroid = ({ src, caption, rotate }) => {
  return (
    <div 
      className={`relative group cursor-pointer transition-all duration-500 ease-out ${rotate} hover:rotate-0 hover:scale-110 hover:z-50 transform-gpu`}
    >
      {/* Polaroid Card */}
      <div className="bg-white p-2 sm:p-3 md:p-4 shadow-lg group-hover:shadow-2xl transition-all duration-500 ease-out w-32 sm:w-40 md:w-48 lg:w-56 group-hover:bg-gray-50">
        {/* Image Container */}
        <div className="relative overflow-hidden aspect-square group-hover:scale-105 transition-transform duration-500 ease-out">
          <img
            src={src}
            alt={caption}
            className="w-full h-full object-cover transition-all duration-500 ease-out group-hover:brightness-110 group-hover:contrast-110"
          />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500 ease-out" />
        </div>
        
        {/* Caption */}
        <div className="mt-2 sm:mt-3 md:mt-4 text-center transition-all duration-500 ease-out">
          <p className="text-gray-800 font-medium text-xs sm:text-sm md:text-base group-hover:text-gray-900 group-hover:scale-105 transition-all duration-500 ease-out" style={{ fontFamily: 'Caveat, cursive' }}>
            {caption}
          </p>
        </div>
      </div>
      
      {/* Enhanced Shadow for Popup Effect */}
      <div className="absolute inset-0 -z-10 bg-black/0 group-hover:bg-black/20 blur-none group-hover:blur-xl scale-95 group-hover:scale-100 transition-all duration-500 ease-out rounded-lg" />
    </div>
  );
};

const PolaroidGallery = () => {
  const polaroids = [
    {
      src: "https://images.unsplash.com/photo-1548142813-c348350df52b?w=400&h=400&fit=crop&crop=faces",
      caption: "Chokling Monastery",
      rotate: "-rotate-6"
    },
    {
      src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=faces",
      caption: "Love and Light ft. my...",
      rotate: "-rotate-3"
    },
    {
      src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop",
      caption: "One Pot Meal",
      rotate: "rotate-3"
    },
    {
      src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
      caption: "Gym",
      rotate: "rotate-6"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 p-4 sm:p-8">
      {/* Main Container */}
      <div className="max-w-6xl mx-auto">
        <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12">
          My Life Moments
        </h1>
        
        {/* Polaroid Gallery */}
        <div className="mt-10 flex justify-center items-start gap-2 sm:gap-4 md:gap-6 lg:gap-8 overflow-hidden px-4 sm:px-6 md:px-8 flex-wrap sm:flex-nowrap">
          {polaroids.map((polaroid, index) => (
            <Polaroid
              key={index}
              src={polaroid.src}
              caption={polaroid.caption}
              rotate={polaroid.rotate}
            />
          ))}
        </div>
        
        {/* Mobile Responsive Grid (Alternative Layout for Very Small Screens) */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:hidden px-4">
          {polaroids.map((polaroid, index) => (
            <div
              key={`mobile-${index}`}
              className={`transform ${polaroid.rotate} hover:rotate-0 hover:scale-105 transition-all duration-500 ease-out group cursor-pointer`}
            >
              <div className="bg-white p-3 shadow-lg group-hover:shadow-xl transition-all duration-500 ease-out">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={polaroid.src}
                    alt={polaroid.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="mt-2 text-center">
                  <p className="text-gray-800 font-medium text-xs group-hover:text-gray-900 transition-colors duration-500 ease-out" style={{ fontFamily: 'Caveat, cursive' }}>
                    {polaroid.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PolaroidGallery;
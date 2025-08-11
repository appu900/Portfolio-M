"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { 
  Home, 
  Github, 
  Linkedin, 
  Mail 
} from "lucide-react";

export default function Hero() {
  const [time, setTime] = useState<string>(new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Kolkata", hour12: true }));
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    console.log("")
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Kolkata", hour12: true }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen bg-black dark:bg-black text-white overflow-hidden">
        <div className="absolute top-4 left-4 bg-white text-sm">Subhashree Pattanik</div>

        {/* Theme Toggle */}
        <button
          className="absolute top-4 right-4 text-sm flex items-center gap-1"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
        </button>

        {/* Floating Navbar */}
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
          <nav className="bg-gray-800/80 backdrop-blur-md border border-gray-600/50 rounded-full px-4 py-2 shadow-2xl md:px-6 md:py-3">
            <div className="flex items-center gap-4 md:gap-6">
              <a href="#home" className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors duration-200 group">
                <Home size={20} className="text-gray-300 group-hover:text-white" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors duration-200 group">
                <Linkedin size={20} className="text-gray-300 group-hover:text-white" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors duration-200 group">
                <Github size={20} className="text-gray-300 group-hover:text-white" />
              </a>
              <a href="mailto:example@email.com" className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors duration-200 group">
                <Mail size={20} className="text-gray-300 group-hover:text-white" />
              </a>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold cursor-pointer hover:scale-110 transition-transform duration-200">
                A
              </div>
            </div>
          </nav>
        </div>

        {/* Background Grid */}
        <div className="absolute inset-0 bg-black">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px),
                radial-gradient(circle, rgba(255,255,255,0.08) 2px, transparent 2px)
              `,
              backgroundSize: "40px 40px, 40px 40px, 120px 120px",
              backgroundPosition: "0 0, 0 0, 20px 20px",
            }}
          />
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white opacity-20 animate-pulse"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-screen px-4">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            I design <em className="italic">moments</em>,{" "}
            <em className="italic">decisions</em>, and{" "}
            <em className="italic">defaults</em>.
          </h1>
          <p className="mt-4 text-gray-400">
            No fluff. No Noise. Just Intentional Design.
          </p>
          <div className="mt-6 flex gap-4">
            <button className="px-6 py-2 rounded-full bg-white text-black font-medium hover:bg-gray-200 transition">
              View Projects
            </button>
            <button className="px-6 py-2 rounded-full bg-gray-800 hover:bg-gray-700 transition">
              Say Hi!
            </button>
          </div>
          <div className="mt-10 flex gap-[-20px]">
            <Polaroid
              src="/pic1.png"
              caption="Chokling Monastery"
              rotate="-rotate-6"
            />
            <Polaroid
              src="/pic2.png"
              caption="Love and Light ft. my..."
              rotate="-rotate-3"
            />
            <Polaroid src="/pic3.png" caption="One Pot Meal" rotate="rotate-3" />
            <Polaroid src="/pic4.png" caption="Gym" rotate="rotate-6" />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="relative min-h-screen bg-black dark:bg-black text-white overflow-hidden py-16">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-black">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px),
                radial-gradient(circle, rgba(255,255,255,0.08) 2px, transparent 2px)
              `,
              backgroundSize: "40px 40px, 40px 40px, 120px 120px",
              backgroundPosition: "0 0, 0 0, 20px 20px",
            }}
          />
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white opacity-20 animate-pulse"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Projects Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 animate-fade-in">
            My Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ProjectCard
              imageSrc="/project1.png"
              title="Portfolio Website"
              description="A personal portfolio showcasing my design and development work with a retro aesthetic."
              githubLink="https://github.com/username/portfolio"
              delay="0s"
            />
            <ProjectCard
              imageSrc="/project2.png"
              title="Task Manager App"
              description="A productivity app for managing tasks with real-time updates and a sleek UI."
              githubLink="https://github.com/username/task-manager"
              delay="0.1s"
            />
            <ProjectCard
              imageSrc="/project3.png"
              title="E-commerce Platform"
              description="A full-stack e-commerce solution with secure payments and user authentication."
              githubLink="https://github.com/username/ecommerce"
              delay="0.2s"
            />
            <ProjectCard
              imageSrc="/project4.png"
              title="Weather Dashboard"
              description="A weather app providing real-time forecasts with an interactive UI."
              githubLink="https://github.com/username/weather-dashboard"
              delay="0.3s"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      {/* About Section */}
{/* About Section */}
<section className="relative min-h-[50vh] bg-black dark:bg-black text-white overflow-hidden py-12 pb-16">
  <div className="absolute inset-0 bg-black">
    <div
      className="absolute inset-0"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px),
          radial-gradient(circle, rgba(255,255,255,0.08) 2px, transparent 2px)
        `,
        backgroundSize: "40px 40px, 40px 40px, 120px 120px",
        backgroundPosition: "0 0, 0 0, 20px 20px",
      }}
    />
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(10)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-white opacity-20 animate-pulse"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}
    </div>
  </div>
  <div className="relative z-10 max-w-3xl mx-auto px-4 text-center flex flex-col md:flex-row items-center justify-center gap-6">
    <div>
      <h2 className="text-2xl md:text-3xl font-bold mb-4">About Me</h2>
      <p className="text-sm md:text-base text-gray-400 leading-relaxed">
        Meme is a self-taught designer, currently working at Zoho. Born and raised in Lucknow, living in Chennai, she galavants everywhere in between. She enjoys art and is also an amateur photographer who’s always taking shots of beautiful things. She is a swiftie, a cat lover, she is into mirror selfies and she loves purple.
      </p>
      <div className="mt-6 flex gap-4 justify-center">
        <button className="px-4 py-2 rounded-full bg-gray-800 hover:bg-gray-700 text-sm transition">Say Hi!</button>
        <button className="px-4 py-2 rounded-full bg-white text-black hover:bg-gray-200 text-sm transition">View Resume</button>
      </div>
    </div>
    <div className="w-full max-w-xs md:max-w-sm lg:max-w-md mt-6 md:mt-0">
      <Image
        src="/pic3.png"
        alt="Yashasvee"
        width={440}
        height={288}
        className="rounded-lg object-cover w-full h-auto border-2 border-gray-600"
      />
    </div>
  </div>
</section>
<div className="h-[70px] bg-black">
 <div
      className="absolute inset-0"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px),
          radial-gradient(circle, rgba(255,255,255,0.08) 2px, transparent 2px)
        `,
        backgroundSize: "40px 40px, 40px 40px, 120px 120px",
        backgroundPosition: "0 0, 0 0, 20px 20px",
      }}
    />
</div>
    </>
  );
}

function Polaroid({
  src,
  caption,
  rotate,
}: {
  src: string;
  caption: string;
  rotate: string;
}) {
  return (
    <div className={`bg-[#1C1C1C] p-2 rounded-2xl border border-gray-600 cursor-pointer shadow-lg ${rotate} md:w-40 transform 
        transition-transform 
        duration-300 
        ease-out 
        hover:-translate-y-7
        hover:shadow-xl`}>
      <Image
        src={src}
        alt={caption}
        width={160}
        height={160}
        className="rounded-md object-cover"
      />
      <p className="mt-2 text-sm text-center transition-all duration-500 ease-out">{caption}</p>
    </div>
  );
}

function ProjectCard({
  imageSrc,
  title,
  description,
  githubLink,
  delay,
}: {
  imageSrc: string;
  title: string;
  description: string;
  githubLink: string;
  delay: string;
}) {
  return (
    <div
      className="bg-[#1C1C1C] p-4 rounded-2xl border border-gray-600 cursor-pointer shadow-lg transform 
        transition-all duration-500 ease-out 
        hover:-translate-y-3 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] 
        animate-fade-in"
      style={{ animationDelay: delay }}
    >
      <Image
        src={imageSrc}
        alt={title}
        width={300}
        height={200}
        className="rounded-md object-cover w-full h-48 transition-transform duration-500 ease-out hover:scale-105"
      />
      <h3 className="mt-4 text-lg font-semibold transition-colors duration-300 ease-out hover:text-purple-400">
        {title}
      </h3>
      <p className="mt-2 text-sm text-gray-400">{description}</p>
      <a
        href={githubLink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex items-center gap-2 text-sm text-gray-300 bg-gray-800/50 px-3 py-2 rounded-full 
          hover:bg-gray-700 hover:text-white transition-all duration-300 ease-out 
          hover:scale-105 hover:shadow-[0_0_10px_rgba(255,255,255,0.1)]"
      >
        <Github size={16} className="animate-pulse" />
        View on GitHub
      </a>
    </div>
  );
}
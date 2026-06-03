import CursorGlow from "./components/CursorGlow";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Image from "next/image";
import mypic from '../public/mypic.png';

export default function Home() {
  return (
    <main className="relative">
      <CursorGlow />

      {/* Two Column Layout */}
      <div className="flex min-h-screen">
        
        {/* Left Column - Sticky Nav (1/3 width) */}
        <div className="w-2/5 fixed h-screen overflow-y-hidden">
    
          {/* Optional: Add Sidebar content here if needed */}
         <Image
src={mypic}
alt="pic"
width={500}
height={400}
style={{ width: '80%', height: 'auto' }}
      />  
      
      <Hero />

      
        </div>


        {/* Right Column - Main Content (2/3 width, offset by left column) */}
        <div className="w-1/2 ml-[50.0%] relative z-10">
       
          <About />
          <Experience />
          <Projects />
          <Contact />
          {/* <Footer /> */}
        </div>

      </div>
    </main>
  );
}
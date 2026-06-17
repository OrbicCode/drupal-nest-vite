import { useState, useEffect, useRef } from "react";
import "./App.css";

export default function App() {
  const [config, setConfig] = useState<any>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const pointerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchConfig() {
      try {
        const response = await fetch("http://localhost:4000/drupal/homepage-config");
        const data = await response.json();
        if (data) {
          setConfig(data);
        }
      } catch (error) {
        console.error("Error fetching config: ", error);
      }
    }
    fetchConfig();
  }, []);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useEffect(() => {
    if (pointerRef.current) {
      pointerRef.current.style.setProperty("--mouse-x", `${mousePosition.x}px`);
      pointerRef.current.style.setProperty("--mouse-y", `${mousePosition.y}px`);
    }
  }, [mousePosition]);

  return (
    <main className='main'>
      <header className='header'>
        <div className='content-wrapper flex justify-between items-center'>
          <div className='logo-container'>
            <img src='/images/forest-logo.png' alt='Logo' className='logo' />
            <span className='site-title'>
              Forest<span className='site-title-highlight'>Fyre</span>
            </span>
          </div>
          <nav>
            <ul>
              <li>
                <a href='/map' className='nav-link'>
                  Map
                </a>
              </li>
              <li>
                <a href='/about' className='nav-link'>
                  About
                </a>
              </li>
              <li>
                <a href='/contact' className='nav-link'>
                  Contact
                </a>
              </li>

              <li>
                <a href='/login' className='nav-link'>
                  Login
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <div className='video-container'>
        <video src='/videos/forest-1.mp4' autoPlay loop muted playsInline className='background-video'>
          <source src='https://motionarray.com/stock-motion-graphics/pack-of-6-abstract-3d-objects-rotating-on-alpha-loop-3402160/' />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className='shape'></div>
      <div className='pointer' ref={pointerRef} aria-hidden='true'></div>

      <div className='hero'>
        <div className='hero-block'>
          <h1>Your window into nature</h1>
          <p>Explore the wonders of our natural world through data-driven insights, all on one map.</p>
          <a href='/map' className='hero-button'>
            View map
          </a>
        </div>
      </div>
    </main>
  );
}

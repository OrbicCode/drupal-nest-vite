import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [config, setConfig] = useState<any>(null);

  useEffect(() => {
    async function fetchConfig() {
      try {
        const response = await fetch("http://localhost:4000/drupal/homepage-config");
        console.log("Response status: ", response);
        const data = await response.json();
        if (data) {
          console.log(data);

          setConfig(data);
        }
      } catch (error) {
        console.error("Error fetching config: ", error);
      }
    }
    fetchConfig();
  }, []);

  return <>{config && <h1>{config.heading}</h1>}</>;
}

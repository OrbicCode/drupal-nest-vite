import { useEffect } from "react";
import styles from "./Map.module.css";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

export default function Map() {
  useEffect(() => {
    const map = new maplibregl.Map({
      container: "map", // container id
      style: "https://demotiles.maplibre.org/globe.json", // style URL
      center: [0, 0], // starting position [lng, lat]
      zoom: 3, // starting zoom
    });

    return () => {
      map.remove();
    };
  }, []);

  return (
    <section>
      <div id='map' className={styles.map}></div>
    </section>
  );
}

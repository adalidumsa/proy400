import { useState } from "react";
import "./estilo1.css";
import Pag1 from "./paginas/Pag1";
import Pag2 from "./paginas/Pag2";
import Pag3 from "./paginas/Pag3";
import Pag4 from "./paginas/Pag4";
import Pag5 from "./paginas/Pag5";

export default function Principal() {
  const [paginaActual, setPaginaActual] = useState("Pag1");

  return (
    <div className="padre">

      <div className="titulos">
        <h1>Sitio Navideño</h1>
        <p>Tarea de React - Tematica de Navidad</p>
      </div>

      <div className="menu">
        <button onClick={() => setPaginaActual("Pag1")}>Pag1</button>
        <button onClick={() => setPaginaActual("Pag2")}>Pag2</button>
        <button onClick={() => setPaginaActual("Pag3")}>Pag3</button>
        <button onClick={() => setPaginaActual("Pag4")}>Pag4</button>
        <button onClick={() => setPaginaActual("Pag5")}>Pag5</button>
      </div>

      <div className="madre">
        <div className="contenido">
          {paginaActual === "Pag1" && <Pag1 />}
          {paginaActual === "Pag2" && <Pag2 />}
          {paginaActual === "Pag3" && <Pag3 />}
          {paginaActual === "Pag4" && <Pag4 />}
          {paginaActual === "Pag5" && <Pag5 />}
        </div>

        <div className="redes">
          <h3>Redes Sociales</h3>
          <a href="https://www.youtube.com/results?search_query=villancicos+navidenos" target="_blank" rel="noreferrer">
            Villancicos en YouTube
          </a>
          <a href="https://open.spotify.com/search/navidad" target="_blank" rel="noreferrer">
            Música Navideña
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
            Facebook
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://www.tiktok.com" target="_blank" rel="noreferrer">
            TikTok Navideño
          </a>
        </div>
      </div>

      <div className="footer">
        Adalid Quispe Huayhua - Proyecto Navideño React-web2-2026
      </div>
    </div>
  );
}
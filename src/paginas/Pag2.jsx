import { useState } from "react";

const itemsNavidad = [
  {
    src: "/nav1.jpg",
    alt: "Arbol de Navidad",
    caption: "Arbol de Navidad con luces",
  },
  {
    src: "/nav2.jpg",
    alt: "Regalos navideños",
    caption: "Regalos en Nochebuena",
  },
  {
    src: "/nav3.jpg",
    alt: "Decoracion de Navidad",
    caption: "Adornos y espiritu festivo",
  },
];

export default function Pag2() {
  const [indice, setIndice] = useState(0);

  const anterior = () => {
    setIndice(indice === 0 ? itemsNavidad.length - 1 : indice - 1);
  };

  const siguiente = () => {
    setIndice(indice === itemsNavidad.length - 1 ? 0 : indice + 1);
  };

  const actual = itemsNavidad[indice];

  return (
    <div>
      <h2>Carrusel Navideño</h2>

      <div className="caja-carrusel carousel slide position-relative">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={actual.src} className="d-block w-100" alt={actual.alt} />
          </div>
        </div>

        <button className="carousel-control-prev" type="button" onClick={anterior}>
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        </button>

        <button className="carousel-control-next" type="button" onClick={siguiente}>
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
        </button>
      </div>

      <p style={{ marginTop: "8px" }}>{actual.caption}</p>
    </div>
  );
}
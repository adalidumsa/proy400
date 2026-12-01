import { useState } from "react";

function Pag4() {
  const [contador, setContador] = useState(0);

  return (
    <div>
      <h2>Contador de Regalos </h2>
      <p>Regalos listos: <strong>{contador}</strong></p>

      <button onClick={() => setContador(contador + 1)} style={{ marginRight: "8px", padding: "6px 12px" }}>
        Sumar regalo
      </button>
      <button onClick={() => setContador(0)} style={{ padding: "6px 12px" }}>
        Reiniciar
      </button>
    </div>
  );
}
export default Pag4;
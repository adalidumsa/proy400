function TarjetaNavidad({ titulo, texto }) {
  return (
    <div className="tarjeta">
      <h4>{titulo}</h4>
      <p>{texto}</p>
    </div>
  );
}

function Pag1() {
  return (
    <div>
      <h2>Bienvenid@ navideñ@</h2>
      <p>¡Hola! Bienvenido a mi página de Navidad</p>
      <TarjetaNavidad
        titulo="El Arbol de Navidad"
        texto="Se arma en familia con luces, esferas y una estrella en la punta"/>
      <TarjetaNavidad
        titulo="La Nochebuena"
        texto="Tiempo para compartir, abrazar y desear paz y felicidad."/>
    </div>
  );
}
export default Pag1;
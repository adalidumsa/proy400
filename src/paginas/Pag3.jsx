const imagenes = [
  "./nav4.jpg",
  "./nav5.jpg",
  "./nav6.jpg",
  "./nav7.jpg",
  "./nav8.jpg",
  "./nav9.jpg",
];

 function Pag3() {
  return (
    <div>
      <h2>Galeria de 6 Imagenes</h2>
      <p>Imagenes de navidad</p>

      <div className="grilla-6">
            {imagenes.map((url, i) => (
          <img key={i} src={url} alt={`Navidad ${i + 1}`} />
        ))}
      </div>
    </div>
  );
}
export default Pag3;
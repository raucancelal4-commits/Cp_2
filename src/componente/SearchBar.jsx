function SearchBar({ buscar, setBuscar }) {
  return (
    <div>
      <h2>Buscar Contacto</h2>

      <input
        type="text"
        placeholder="Buscar por nombre..."
        value={buscar}
        onChange={(e) => setBuscar(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
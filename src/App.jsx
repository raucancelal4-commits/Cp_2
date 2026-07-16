import { useState } from "react";
import "./App.css";

import SearchBar from "./componente/SearchBar";
import ContactForm from "./componente/ContactForm";
import ContactList from "./componente/ContactList";

function App() {

  const [contactos, setContactos] = useState([]);
  const [buscar, setBuscar] = useState("");
  const [contactoEditar, setContactoEditar] = useState(null);


  // Agregar contacto
  const agregarContacto = (nuevoContacto) => {
    setContactos([
      ...contactos,
      nuevoContacto
    ]);
  };


  // Eliminar contacto
  const eliminarContacto = (id) => {

    const confirmar = window.confirm(
      "¿Desea eliminar este contacto?"
    );

    if (confirmar) {
      setContactos(
        contactos.filter(
          (contacto) => contacto.id !== id
        )
      );
    }

  };


  // Seleccionar contacto para editar
  const editarContacto = (contacto) => {
    setContactoEditar(contacto);
  };


  // Actualizar contacto
  const actualizarContacto = (contactoActualizado) => {

    setContactos(
      contactos.map((contacto) =>
        contacto.id === contactoActualizado.id
          ? contactoActualizado
          : contacto
      )
    );

    setContactoEditar(null);

  };


  // Buscar contactos por nombre
  const contactosFiltrados = contactos.filter((contacto) =>
    contacto.nombre
      .toLowerCase()
      .includes(buscar.toLowerCase())
  );


  return (
    <div className="container">

      <h1>
        Agenda de Contactos
      </h1>


      <SearchBar
        buscar={buscar}
        setBuscar={setBuscar}
      />


      <ContactForm
        agregarContacto={agregarContacto}
        contactoEditar={contactoEditar}
        actualizarContacto={actualizarContacto}
      />

      <ContactList
        contactos={contactosFiltrados}
        editarContacto={editarContacto}
        eliminarContacto={eliminarContacto}
      />

    </div>
  );
}


export default App;
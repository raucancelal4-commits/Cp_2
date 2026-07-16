import { useState, useEffect } from "react";


function ContactForm({ agregarContacto, contactoEditar, actualizarContacto }) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");

  useEffect(() => {
    if (contactoEditar) {
      setNombre(contactoEditar.nombre);
      setCorreo(contactoEditar.correo);
      setTelefono(contactoEditar.telefono);
    } else {
      setNombre("");
      setCorreo("");
      setTelefono("");
    }
  }, [contactoEditar]);

  const guardarContacto = (e) => {
    e.preventDefault();

    if (nombre === "" || correo === "" || telefono === "") {
      alert("Todos los campos son obligatorios");
      return;
    }

    if (!correo.includes("@") || !correo.includes(".")) {
      alert("Ingrese un correo válido");
      return;
    }

    if (isNaN(telefono)) {
      alert("El teléfono solo debe contener números");
      return;
    }

    if (contactoEditar) {

      const contactoActualizado = {
        id: contactoEditar.id,
        nombre,
        correo,
        telefono,
      };
      actualizarContacto(contactoActualizado);
    } else {
      
      const nuevoContacto = {
        id: Date.now(),
        nombre,
        correo,
        telefono,
      };
      agregarContacto(nuevoContacto);
    }


    setNombre("");
    setCorreo("");
    setTelefono("");
  };

  return (
    <div className="contact-form-container">
      {/* El título cambia dinámicamente si estamos editando */}
      <h2>{contactoEditar ? "Editar Contacto" : "Registrar Contacto"}</h2>

      <form onSubmit={guardarContacto}>
        <p>Nombre</p>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Nombre completo"
        />

        <p>Correo</p>
        <input
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          placeholder="ejemplo@correo.com"
        />

        <p>Teléfono</p>
        <input
          type="text"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          placeholder="Solo números"
        />

        {/* El botón cambia dinámicamente si estamos editando */}
        <button type="submit">
          {contactoEditar ? "Actualizar" : "Guardar"}
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
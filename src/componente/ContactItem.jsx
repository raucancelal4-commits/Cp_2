function ContactItem({ contacto, editarContacto, eliminarContacto }) {
  return (
    <div className="contacto">
      <h3>{contacto.nombre}</h3>

      <p>Correo: {contacto.correo}</p>

      <p>Teléfono: {contacto.telefono}</p>

      <button onClick={() => editarContacto(contacto)}>
        Editar
      </button>

      <button onClick={() => eliminarContacto(contacto.id)}>
        Eliminar
      </button>
    </div>
  );
}

export default ContactItem;
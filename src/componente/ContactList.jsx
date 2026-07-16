import ContactItem from "./ContactItem";

function ContactList({
  contactos,
  editarContacto,
  eliminarContacto,
}) {
  return (
    <div>
      <h2>Lista de Contactos</h2>

      {contactos.length === 0 ? (
        <p>No hay contactos registrados.</p>
      ) : (
        contactos.map((contacto) => (
          <ContactItem
            key={contacto.id}
            contacto={contacto}
            editarContacto={editarContacto}
            eliminarContacto={eliminarContacto}
          />
        ))
      )}
    </div>
  );
}

export default ContactList;
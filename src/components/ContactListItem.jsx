const ContactListItem = ({ id, name, number, onDelete }) => (
  <li>
    <p>{name}</p>
    <p>{number}</p>
    <button type="button" onClick={() => onDelete(id)}>
      Delete
    </button>
  </li>
)

export default ContactListItem
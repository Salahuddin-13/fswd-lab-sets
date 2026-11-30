import React from 'react';

// Functional ContactList component using object destructuring & template literals
const ContactList = ({ contacts, onDelete }) => {
  return (
    <section className="contact-list">
      <h2>{`Saved Contacts (${contacts.length})`}</h2>
      {contacts.length === 0 ? (
        <p className="empty">No contacts saved yet.</p>
      ) : (
        <ul>
          {contacts.map((contact) => {
            const { id, name, phone, email } = contact;
            return (
              <li key={id} className="contact-card">
                <div>
                  <h3>{name}</h3>
                  <p>{`Phone: ${phone} | Email: ${email}`}</p>
                </div>
                <button type="button" onClick={() => onDelete(id)}>
                  Remove
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default ContactList;

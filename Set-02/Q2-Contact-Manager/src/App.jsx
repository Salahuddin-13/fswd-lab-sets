import React, { useState } from 'react';
import ContactForm from './components/ContactForm.jsx';
import ContactList from './components/ContactList.jsx';

function App() {
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Ayesha Siddiqui', phone: '9876543210', email: 'ayesha@example.com' },
    { id: 2, name: 'Vikram Rao', phone: '9123456780', email: 'vikram@example.com' },
  ]);

  const headerTemplate = (
    <header className="app-header">
      <h1>Contact Manager</h1>
      <p>{`Manage your personal and professional connections (${contacts.length} total)`}</p>
    </header>
  );

  const addContact = (newContact) => {
    setContacts((prev) => [newContact, ...prev]);
  };

  const deleteContact = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="container">
      {headerTemplate}
      <div className="layout">
        <ContactForm onAddContact={addContact} />
        <ContactList contacts={contacts} onDelete={deleteContact} />
      </div>
    </div>
  );
}

export default App;

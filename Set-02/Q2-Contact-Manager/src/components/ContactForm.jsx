import React, { Component } from 'react';

// Class-based ContactForm component
class ContactForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      phone: '',
      email: '',
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, email } = this.state;
    if (!name.trim() || !phone.trim() || !email.trim()) return;

    this.props.onAddContact({
      id: Date.now(),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
    });

    this.setState({ name: '', phone: '', email: '' });
  };

  render() {
    const { name, phone, email } = this.state;
    return (
      <form className="contact-form" onSubmit={this.handleSubmit}>
        <h2>Add New Contact</h2>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={name}
          onChange={this.handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={phone}
          onChange={this.handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={email}
          onChange={this.handleChange}
          required
        />
        <button type="submit">Save Contact</button>
      </form>
    );
  }
}

export default ContactForm;

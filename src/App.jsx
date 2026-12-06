import { Component } from 'react'
import { nanoid } from 'nanoid'
import ContactForm from './components/ContactForm'
import Filter from './components/Filter'
import ContactList from './components/ContactList'
import './App.css'

class App extends Component {
  state = {
    contacts: [
      { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
      { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
      { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
      { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
    ],
    filter: '',
  }

  addContact = ({ name, number }) => {
    const normalized = name.trim().toLowerCase()
    const isDuplicate = this.state.contacts.some(
      (contact) => contact.name.toLowerCase() === normalized
    )

    if (isDuplicate) {
      alert(`${name} is already in contacts`)
      return false
    }

    this.setState((prev) => ({
      contacts: [...prev.contacts, { id: nanoid(), name: name.trim(), number }],
    }))
    return true
  }

  deleteContact = (id) => {
    this.setState((prev) => ({
      contacts: prev.contacts.filter((contact) => contact.id !== id),
    }))
  }

  changeFilter = (value) => {
    this.setState({ filter: value })
  }

  getFilteredContacts = () => {
    const { contacts, filter } = this.state
    const normalized = filter.toLowerCase().trim()
    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(normalized)
    )
  }

  render() {
    return (
      <div>
        <h1>Phonebook</h1>
        <ContactForm onSubmit={this.addContact} />

        <h2>Contacts</h2>
        <Filter value={this.state.filter} onChange={this.changeFilter} />
        <ContactList
          contacts={this.getFilteredContacts()}
          onDelete={this.deleteContact}
        />
      </div>
    )
  }
}

export default App
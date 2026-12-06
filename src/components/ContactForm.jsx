import { Component } from 'react'

class ContactForm extends Component {
  state = {
    name: '',
    number: '',
  }

  handleChange = (evt) => {
    const { name, value } = evt.target
    this.setState({ [name]: value })
  }

  handleSubmit = (evt) => {
    evt.preventDefault()
    const isAdded = this.props.onSubmit(this.state)
    if (isAdded) {
      this.setState({ name: '', number: '' })
    }
  }

  render() {
    const { name, number } = this.state

    return (
      <form onSubmit={this.handleSubmit}>
        <label>
          Name
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={this.handleChange}
          />
        </label>
        <label>
          Number
          <input
            type="tel"
            name="number"
            required
            value={number}
            onChange={this.handleChange}
          />
        </label>
        <button type="submit">Add contact</button>
      </form>
    )
  }
}

export default ContactForm
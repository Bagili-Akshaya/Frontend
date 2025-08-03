import { useState } from 'react';

export default function VolunteerForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for volunteering, " + formData.name + "!");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="volunteer" className="p-5 bg-light">
      <div className="container">
        <h2>Volunteer With Us</h2>
        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-md-6">
            <input type="text" name="name" className="form-control" placeholder="Your Name" required value={formData.name} onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <input type="email" name="email" className="form-control" placeholder="Your Email" required value={formData.email} onChange={handleChange} />
          </div>
          <div className="col-12">
            <textarea name="message" className="form-control" rows="4" placeholder="Why do you want to volunteer?" required value={formData.message} onChange={handleChange}></textarea>
          </div>
          <div className="col-12">
            <button type="submit" className="btn btn-primary">Submit</button>
          </div>
        </form>
      </div>
    </section>
  )
}

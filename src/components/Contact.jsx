import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Mail, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const emailAddress = 'adityapradipsharma@gmail.com';
const baseUrl = import.meta.env.BASE_URL;

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${formData.name}`);
    const body = encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`);
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    setStatus('Your email app should open with the message ready to send. If it does not, email me directly.');
  };

  return (
    <section className="section section-contact" id="contact">
      <div className="container">
        <div className="contact-panel reveal">
          <div className="contact-copy">
            <p className="eyebrow">07 — GET IN TOUCH</p>
            <h2>Have something<br />good to <span className="gradient-text">build?</span></h2>
            <p>I&apos;m always glad to connect about software, AI, cloud, student communities, and opportunities to learn.</p>
            <a className="contact-email" href={`mailto:${emailAddress}`}><Mail size={18} /> {emailAddress} <ArrowUpRight size={15} /></a>
            <div className="contact-socials">
              <a href="https://www.linkedin.com/in/aditya-sharma-73b377363" target="_blank" rel="noreferrer"><LinkedinIcon size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
              <a href="https://github.com/Advaitam07" target="_blank" rel="noreferrer"><GithubIcon size={16} /> GitHub <ArrowUpRight size={13} /></a>
              <a href={`${baseUrl}Aditya-Pradeep-Sharma-Resume.pdf`} download="Aditya-Pradeep-Sharma-Resume.pdf"><ArrowDown size={15} /> Resume</a>
              <a href="tel:+918856076779">Call +91 88560 76779 <ArrowUpRight size={13} /></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <span className="card-kicker">SEND A NOTE</span>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} placeholder="Jane Smith" required />
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="jane@company.com" required />
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows="4" value={formData.message} onChange={handleChange} placeholder="What would you like to talk about?" required />
            <button className="button button-primary" type="submit">Continue to email <Send size={15} /></button>
            <p className="form-note" role="status">{status || 'This form opens your default email app; it does not send data to a backend.'}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;

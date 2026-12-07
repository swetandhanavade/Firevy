import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin } from "lucide-react";
import SectionHead from "../common/SectionHead";
import { services } from "../../data/services";

/**
 * Contact and project enquiry form section with submission confirmation state.
 */
export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <SectionHead
            eyebrow="LET'S TALK"
            title={
              <>
                Have an idea?
                <br />
                <span>Let's make it real.</span>
              </>
            }
            desc="Tell us what you're thinking. We'll help you work out a practical next step."
          />
          <div className="contact-detail">
            <span>
              <Mail size={18} />
            </span>
            <div>
              <small>EMAIL US</small>
              <a href="mailto:contact@firevy.co">contact@firevy.co</a>
            </div>
          </div>
          <div className="contact-detail">
            <span>
              <MapPin size={18} />
            </span>
            <div>
              <small>WORKING WITH TEAMS</small>
              <b>Across locations and time zones</b>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <div className="form-heading">
            <span>PROJECT ENQUIRY</span>
            <span className="form-dot"></span>
          </div>
          {sent ? (
            <div className="success-state">
              <div className="success-icon">
                <Check size={25} />
              </div>
              <h3>Thanks for reaching out.</h3>
              <p>
                Your message is ready. Connect this form to your backend or
                email service to receive enquiries.
              </p>
              <button
                type="button"
                className="text-link"
                onClick={() => setSent(false)}
              >
                Send another message <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <>
              <div className="form-row">
                <label>
                  Your name
                  <input
                    name="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Jane Smith"
                    required
                  />
                </label>
                <label>
                  Email address
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update}
                    placeholder="jane@company.com"
                    required
                  />
                </label>
              </div>
              <label>
                What can we help with?
                <select
                  name="service"
                  value={form.service}
                  onChange={update}
                  required
                >
                  <option value="">Choose a service</option>
                  {services.map((service) => (
                    <option key={service.n}>{service.title}</option>
                  ))}
                  <option>Something else</option>
                </select>
              </label>
              <label>
                Tell us a little about your project
                <textarea
                  name="message"
                  value={form.message}
                  onChange={update}
                  placeholder="A few details about your idea, goals or challenge..."
                  rows="4"
                  required
                />
              </label>
              <button className="btn btn-primary form-submit" type="submit">
                Send enquiry <ArrowUpRight size={18} />
              </button>
              <small className="form-privacy">
                We'll only use these details to respond to your enquiry.
              </small>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

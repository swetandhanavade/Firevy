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
      <div className="container">
        <div className="contact-hero">
          <div className="contact-eyebrow">
            <span className="contact-eyebrow-dot" aria-hidden="true" />
            <span>LET&apos;S TALK</span>
          </div>
          <h1 className="contact-hero-title">
            Have an idea?
            <br />
            <span>Let&apos;s make it real.</span>
            <a
              href="#contact-content"
              className="contact-hero-arrow"
              aria-label="Jump to project enquiry form"
            >
              <ArrowUpRight size={24} />
            </a>
          </h1>
        </div>

        <div className="contact-grid" id="contact-content">
          <div className="contact-copy">
            <p className="contact-lead">
              Tell us what you&apos;re thinking. We&apos;ll help you work out a
              practical next step.
            </p>

            <div className="contact-details-list">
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
                  <b>2nd Floor , Opp. Vishal Nagar Society , Katargam, Surat - 395004</b>
                </div>
              </div>
            </div>
          </div>

          <form
            className="contact-form"
            id="contact-form"
            onSubmit={submit}
          >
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
                    <span>Your name</span>
                    <input
                      name="name"
                      value={form.name}
                      onChange={update}
                      placeholder="Jane Smith"
                      required
                    />
                  </label>
                  <label>
                    <span>Email address</span>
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
                  <span>What can we help with?</span>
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
                  <span>Tell us a little about your project</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={update}
                    placeholder="A few details about your idea, goals or challenge..."
                    rows="5"
                    required
                  />
                </label>
                <div className="form-footer">
                  <small className="form-privacy">
                    We&apos;ll only use these details to respond to your enquiry.
                  </small>
                  <button className="btn btn-primary form-submit" type="submit">
                    <span>Send enquiry</span>
                    <span className="form-submit-icon" aria-hidden="true">
                      <ArrowUpRight size={17} />
                    </span>
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

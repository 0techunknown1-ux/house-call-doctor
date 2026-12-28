import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, ArrowUpRight, Phone, Menu, X, Star, Clock3, ShieldCheck,
  HeartHandshake, House, Hotel, Stethoscope, CalendarDays, MapPin, CheckCircle2,
  ChevronDown, Instagram, MessageCircle, Send, Activity, HeartPulse, UserRound,
  ClipboardCheck, Sparkles, Mail
} from 'lucide-react';
import './styles.css';

const PHONE = '+13057630072';
const DISPLAY_PHONE = '+1 305-763-0072';
const INSTAGRAM = 'https://www.instagram.com/housecalldoctorinternational18/';

const reviews = [
  { quote: 'Excellent, caring, thorough and sound service. Doctor is always available promptly and at different hours of the day. Would recommend his services to anyone needing someone to go to their home and yet still receive the best care.', name: 'Lvargas84' },
  { quote: 'Amazing service!! Lorraine and Wilson are great people and made the process quick and painless for me, although I am normally scared of needles. I will be coming back soon!', name: 'Ramon Moreno' },
  { quote: 'The doctor came to my hotel very quickly and his fee was lower than any other doctor. He answered all my medical questions and provided me with great service. I recommend him to everyone.', name: 'Beatriz Martinez' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [formState, setFormState] = useState('idle');
  const [formMessage, setFormMessage] = useState('');

  const closeMenu = () => setMenuOpen(false);
  const submitEnquiry = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT;
    if (!endpoint) {
      setFormState('error');
      setFormMessage('The enquiry form is ready, but the business has not connected a secure submission endpoint yet. Please call the number above to enquire.');
      return;
    }
    setFormState('sending');
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Request could not be submitted');
      setFormState('success');
      setFormMessage('Your enquiry has been submitted. The team will contact you to confirm availability and details.');
      form.reset();
    } catch {
      setFormState('error');
      setFormMessage('We could not submit your enquiry. Please call the business directly.');
    }
  };

  const nav = [
    ['Home', '#home'], ['About', '#about'], ['Services', '#services'],
    ['Reviews', '#reviews'], ['How it works', '#how-it-works'], ['FAQs', '#faqs']
  ];

  return (
    <>
      <div className="topline"><span><Clock3 size={14}/> Listed as open 24 hours</span><span className="topline-dot"/> <span>Personal healthcare, with convenience in mind</span></div>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="House Call Doctor International home">
          <span className="brand-mark"><PlusMark /></span>
          <span className="brand-copy"><b>HOUSE CALL DOCTOR</b><small>INTERNATIONAL</small></span>
        </a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#appointment" onClick={closeMenu}>Request a doctor <ArrowUpRight size={16}/></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-bg-shape shape-one"/><div className="hero-bg-shape shape-two"/>
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line"/> PERSONAL HEALTHCARE, MADE MORE CONVENIENT</div>
              <h1>Quality medical care,<br/><em>right where</em> you need it.</h1>
              <p className="hero-lead">Experience convenient, personalised healthcare with House Call Doctor International. Professional medical attention designed around your comfort and convenience.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#appointment">Request a Doctor <ArrowRight size={18}/></a>
                <a className="btn btn-outline" href={`tel:${PHONE}`}><Phone size={17}/> Call Now</a>
              </div>
              <div className="hero-rating">
                <div className="rating-stars"><Star/><Star/><Star/><Star/><Star/></div>
                <div><b>4.7/5 Google rating</b><span>Based on 15 Google reviews</span></div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo"><img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=85" alt="Doctor in a professional clinical setting"/></div>
              <div className="photo-label"><span className="label-icon"><HeartPulse size={20}/></span><span><b>Care that comes to you</b><small>Enquire about visit options</small></span></div>
              <div className="floating-rating"><span className="float-star"><Star size={17} fill="currentColor"/></span><span><b>4.7</b><small>Google rating</small></span></div>
              <div className="visual-caption">YOUR COMFORT. YOUR CARE. YOUR TIME.</div>
            </div>
          </div>
          <div className="hero-bottom"><span>01 <i/> 04</span><span>HOUSE CALL DOCTOR INTERNATIONAL</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="trust-strip" aria-label="Business highlights">
          <div className="trust-item"><span className="trust-icon"><Star/></span><div><b>4.7 / 5</b><small>Google rating</small></div></div>
          <div className="trust-item"><span className="trust-icon"><MessageCircle/></span><div><b>15 Reviews</b><small>Google customer feedback</small></div></div>
          <div className="trust-item"><span className="trust-icon"><Clock3/></span><div><b>Open 24 Hours</b><small>As listed on Google</small></div></div>
          <div className="trust-item"><span className="trust-icon"><HeartHandshake/></span><div><b>Patient focused</b><small>Personalised attention</small></div></div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-kicker">A MORE PERSONAL APPROACH</div>
          <div className="about-grid">
            <div className="about-heading"><h2>Healthcare should fit <em>your life.</em></h2><p className="section-intro">A more convenient way to start a conversation about the medical attention you need.</p><a className="text-link" href="#appointment">Speak with the team <ArrowUpRight size={17}/></a></div>
            <div className="about-content"><p className="large-copy">When getting to a clinic is difficult or simply inconvenient, a house-call service can offer another way to seek medical attention.</p><p>House Call Doctor International is focused on making healthcare enquiries more convenient and personal. Contact the team to discuss your needs, ask about visit options, and confirm availability before an appointment is arranged.</p><div className="about-points"><div><CheckCircle2/><span>Comfort-led experience</span></div><div><CheckCircle2/><span>Personal attention</span></div><div><CheckCircle2/><span>Clear appointment enquiries</span></div></div></div>
          </div>
          <div className="about-image-row">
            <div className="about-image"><img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85" alt="Healthcare professional speaking with a patient"/></div>
            <div className="about-note"><span className="note-number">01 /</span><h3>Care begins with a conversation.</h3><p>Tell the team what you need. They can discuss the service options and confirm whether an appointment is available.</p><a href="#contact" className="text-link">Get in touch <ArrowUpRight size={16}/></a></div>
            <div className="about-stat"><b>24<span>/7</span></b><small>Listed availability</small><p>Contact the business to confirm appointment availability.</p></div>
          </div>
        </section>

        <section className="services-section section" id="services">
          <div className="services-top"><div><div className="section-kicker light-kicker">START WITH AN ENQUIRY</div><h2>How can we <em>help?</em></h2></div><p>Tell us what kind of medical assistance you are looking for. The team can confirm which services are currently offered and available.</p></div>
          <div className="service-grid">
            <Service icon={<House/>} num="01" title="Home visit enquiry" desc="Ask about the possibility of arranging a medical visit at your home."/>
            <Service icon={<Hotel/>} num="02" title="Hotel visit enquiry" desc="If you are travelling, enquire about medical visit options at your hotel."/>
            <Service icon={<Stethoscope/>} num="03" title="General medical enquiry" desc="Share your concern and ask the team which service options may be suitable."/>
          </div>
          <div className="services-disclaimer"><ShieldCheck size={17}/> Service availability and suitability must be confirmed directly with the business.</div>
        </section>

        <section className="why-section section">
          <div className="why-image"><img src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1100&q=85" alt="Healthcare professional offering attentive patient care"/><div className="why-image-tag"><Activity/><span>Personalised care experience</span></div></div>
          <div className="why-content"><div className="section-kicker">THE HOUSE CALL DIFFERENCE</div><h2>Thoughtful care.<br/><em>More convenience.</em></h2><p className="section-intro">Healthcare support should feel clear, considered, and centred around the person seeking it.</p>
            <div className="why-list">
              <Why icon={<Clock3/>} title="24-hour listed availability" desc="The Google Business Profile lists the service as open 24 hours. Call to confirm availability."/>
              <Why icon={<HeartHandshake/>} title="A personal experience" desc="A service approach that puts comfort and individual needs at the centre."/>
              <Why icon={<Phone/>} title="Easy to reach" desc="Speak directly with the business to discuss your enquiry and next steps."/>
            </div>
          </div>
        </section>

        <section className="reviews-section section" id="reviews">
          <div className="reviews-header"><div><div className="section-kicker">KIND WORDS FROM CUSTOMERS</div><h2>Experiences that <em>speak.</em></h2></div><div className="overall-rating"><b>4.7</b><div><div className="rating-stars"><Star/><Star/><Star/><Star/><Star/></div><small>Google rating · 15 reviews</small></div></div></div>
          <div className="review-grid">{reviews.map((r, i) => <article className="review-card" key={r.name}><div className="review-top"><div className="rating-stars"><Star/><Star/><Star/><Star/><Star/></div><span>GOOGLE REVIEW</span></div><div className="quote-mark">“</div><blockquote>{r.quote}</blockquote><div className="review-author"><span className="avatar">{r.name.charAt(0)}</span><b>{r.name}</b><span className="verified"><CheckCircle2 size={14}/> Customer review</span></div></article>)}</div>
          <p className="review-footnote">Testimonials reproduced as supplied. Overall rating and review count are from the business information provided.</p>
        </section>

        <section className="process-section section" id="how-it-works">
          <div className="process-heading"><div className="section-kicker">SIMPLE, CLEAR NEXT STEPS</div><h2>From enquiry to <em>appointment.</em></h2><p>Four straightforward steps to help you understand the process.</p></div>
          <div className="steps">
            <Step n="01" icon={<Phone/>} title="Contact us" desc="Call the team or send an appointment enquiry."/>
            <Step n="02" icon={<ClipboardCheck/>} title="Share your needs" desc="Explain what kind of medical assistance you are looking for."/>
            <Step n="03" icon={<CalendarDays/>} title="Confirm the details" desc="Discuss availability, visit type, location, and appointment details."/>
            <Step n="04" icon={<HeartPulse/>} title="Receive your service" desc="Proceed once the team has confirmed the appointment with you."/>
          </div>
        </section>

        <section className="availability-section">
          <div className="availability-orb"/><div className="availability-inner"><div><div className="section-kicker light-kicker">HERE WHEN YOU NEED TO ASK</div><h2>Healthcare availability<br/>around <em>the clock.</em></h2><p>House Call Doctor International is listed as open 24 hours. Contact the team to enquire about medical assistance and appointment availability.</p><a className="btn btn-white" href={`tel:${PHONE}`}><Phone size={17}/> Call {DISPLAY_PHONE}</a></div><div className="availability-side"><div className="clock-illustration"><Clock3 size={58}/><span>24</span></div><small>OPEN 24 HOURS</small><span className="availability-line"/></div></div>
        </section>

        <section className="faq-section section" id="faqs">
          <div className="faq-intro"><div className="section-kicker">GOOD TO KNOW</div><h2>Frequently asked <em>questions.</em></h2><p>Need something else? Call the team directly and they can help clarify your enquiry.</p><a className="text-link" href={`tel:${PHONE}`}>Call {DISPLAY_PHONE} <ArrowUpRight size={16}/></a></div>
          <div className="faq-list">
            {[
              ['Is the service available 24 hours?', 'The Google Business Profile lists House Call Doctor International as open 24 hours. Please call to confirm appointment availability at your preferred time.'],
              ['Do you provide home or hotel visits?', 'Customer reviews supplied for this website mention home and hotel visits. Contact the business to confirm current visit options, service area, and availability.'],
              ['How do I request an appointment?', 'Call +1 305-763-0072 or complete the enquiry form. The team must confirm the appointment details with you.'],
              ['What medical services are offered?', 'Specific treatments and services have not yet been confirmed for this website. Please contact the business directly to ask about your needs.'],
              ['Where do you provide services?', 'The service area has not been verified. Please contact the business before relying on a location or requesting a visit.']
            ].map(([q, a], i) => <div className={faqOpen === i ? 'faq-item faq-active' : 'faq-item'} key={q}><button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)} aria-expanded={faqOpen === i}><span>{q}</span><ChevronDown size={19}/></button>{faqOpen === i && <p>{a}</p>}</div>)}
          </div>
        </section>

        <section className="appointment-section section" id="appointment">
          <div className="appointment-left"><div className="section-kicker light-kicker">LET'S TALK ABOUT YOUR NEEDS</div><h2>Request an <em>appointment.</em></h2><p>Share a few details and the team can contact you to discuss service options and confirm availability.</p><div className="appointment-contact"><span><Phone/></span><div><small>PREFER TO CALL?</small><a href={`tel:${PHONE}`}>{DISPLAY_PHONE}</a></div></div><div className="privacy-note"><ShieldCheck size={17}/> Please do not include emergency details or highly sensitive medical information in this form.</div></div>
          <form className="appointment-form" onSubmit={submitEnquiry}>
            <div className="form-heading"><h3>Appointment enquiry</h3><span>All fields marked * are required</span></div>
            <div className="form-grid">
              <label>Patient name *<input name="patientName" autoComplete="name" placeholder="Your full name" required/></label>
              <label>Phone number *<input name="phone" type="tel" autoComplete="tel" placeholder="Your contact number" required/></label>
              <label>Type of enquiry *<select name="serviceType" required defaultValue=""><option value="" disabled>Select an option</option><option>Home visit enquiry</option><option>Hotel visit enquiry</option><option>General medical enquiry</option><option>Other / not sure</option></select></label>
              <label>Visit preference *<select name="visitType" required defaultValue=""><option value="" disabled>Select visit type</option><option>Home</option><option>Hotel</option><option>Discuss with team</option></select></label>
              <label>Preferred date<input name="preferredDate" type="date"/></label>
              <label>Preferred time<input name="preferredTime" type="time"/></label>
              <label className="full-field">Location *<input name="location" placeholder="City / area and visit address" required/></label>
              <label className="full-field">Additional message<textarea name="message" rows="3" placeholder="Briefly describe your enquiry (please avoid sensitive medical details)."/></label>
            </div>
            <button className="btn btn-primary form-submit" type="submit" disabled={formState === 'sending'}>{formState === 'sending' ? 'Submitting…' : 'Request an appointment'} <Send size={17}/></button>
            {formMessage && <p className={`form-feedback ${formState}`} role="status">{formMessage}</p>}
            <p className="form-small">This is an appointment enquiry, not a confirmed booking. The business must confirm availability.</p>
          </form>
        </section>

        <section className="contact-section section" id="contact">
          <div className="contact-heading"><div className="section-kicker">WE'RE EASY TO REACH</div><h2>Let's start a <em>conversation.</em></h2><p>For appointment availability, service details, or general enquiries, contact House Call Doctor International directly.</p></div>
          <div className="contact-cards">
            <a className="contact-card" href={`tel:${PHONE}`}><span className="contact-icon"><Phone/></span><small>CALL THE TEAM</small><b>{DISPLAY_PHONE}</b><span className="contact-link">Call now <ArrowUpRight/></span></a>
            <a className="contact-card" href={INSTAGRAM} target="_blank" rel="noreferrer"><span className="contact-icon"><Instagram/></span><small>FOLLOW / MESSAGE</small><b>Instagram</b><span className="contact-link">Visit profile <ArrowUpRight/></span></a>
            <div className="contact-card"><span className="contact-icon"><Clock3/></span><small>LISTED AVAILABILITY</small><b>Open 24 Hours</b><span className="contact-link">Confirm by phone</span></div>
          </div>
          <div className="location-placeholder"><MapPin/><div><b>Service location</b><span>Business address and service area have not been verified. Contact the team to confirm coverage.</span></div></div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><PlusMark/></span><span className="brand-copy"><b>HOUSE CALL DOCTOR</b><small>INTERNATIONAL</small></span></a><p>Personalised healthcare enquiries, with convenience in mind.</p><a className="footer-call" href={`tel:${PHONE}`}><Phone size={16}/> {DISPLAY_PHONE}</a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} House Call Doctor International. All rights reserved.</span><div><a href="/privacy.html">Privacy policy</a><a href="/terms.html">Terms of use</a><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13}/></a></div></div>
        <p className="medical-disclaimer">This website provides general business information only and is not medical advice. In an emergency, contact your local emergency services. Appointment requests are not confirmed until the business contacts you.</p>
      </footer>
    </>
  );
}

function PlusMark() { return <span className="plus-mark"><i/><b/></span>; }
function Service({icon, num, title, desc}) { return <article className="service-card"><div className="service-card-top"><span className="service-icon">{icon}</span><span>{num}</span></div><h3>{title}</h3><p>{desc}</p><a href="#appointment">Enquire <ArrowUpRight size={16}/></a></article>; }
function Why({icon, title, desc}) { return <div className="why-item"><span>{icon}</span><div><b>{title}</b><p>{desc}</p></div></div>; }
function Step({n, icon, title, desc}) { return <article className="step"><div className="step-top"><span className="step-icon">{icon}</span><span>{n}</span></div><h3>{title}</h3><p>{desc}</p></article>; }

createRoot(document.getElementById('root')).render(<App/>);
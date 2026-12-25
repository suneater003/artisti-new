import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Instagram, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import eagle from '../assets/art/sticker3-small.webp';
import graffiti from '../assets/art/sticker2.png';
import skull from '../assets/art/sticker1.png';
import './contact.css';

const EMAIL = 'artistiartclubsmit@gmail.com';

const LINKS = [
  { label: 'WhatsApp group', Icon: MessageCircle, url: 'https://chat.whatsapp.com/JXP8GOeQpS6ENdvRRmNjzm' },
  { label: 'Instagram', Icon: Instagram, url: 'https://www.instagram.com/artistismit/' },
  { label: 'LinkedIn', Icon: Linkedin, url: 'https://www.linkedin.com/company/artisti-smit/posts/?feedView=all' },
  { label: 'Find us on the map', Icon: MapPin, url: 'https://www.google.com/maps/search/?api=1&query=Sikkim+Manipal+Institute+of+Technology+Majhitar' },
];

const TOPICS = [
  {
    id: 'join',
    label: 'Join the club',
    subject: 'Joining Artisti',
    hint: 'Tell us your year, your branch and what you like to make.',
    colour: '#1fe0cf',
    sticker: eagle,
  },
  {
    id: 'art',
    label: 'Show my art',
    subject: 'My artwork for Artisti',
    hint: 'Tell us about the piece. You can attach pictures once the email opens.',
    colour: '#ffc21a',
    sticker: graffiti,
  },
  {
    id: 'other',
    label: 'Something else',
    subject: 'Hello Artisti',
    hint: 'Events, workshops, exhibitions, or just hello.',
    colour: '#ff6fae',
    sticker: skull,
  },
];

const Contact = () => {
  const cardRef = useRef(null);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [previousColour, setPreviousColour] = useState(TOPICS[0].colour);
  const [message, setMessage] = useState('');
  const [copyState, setCopyState] = useState('');

  useEffect(() => {
    if (!copyState) return undefined;
    const timer = setTimeout(() => setCopyState(''), 4000);
    return () => clearTimeout(timer);
  }, [copyState]);

  const chooseTopic = (next) => {
    setPreviousColour(topic.colour);
    setTopic(next);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  };

  // The card leans towards the mouse. Touch screens keep it flat.
  const tilt = (e) => {
    if (e.pointerType !== 'mouse') return;
    const box = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    cardRef.current.style.setProperty('--turn-x', `${(0.5 - y) * 10}deg`);
    cardRef.current.style.setProperty('--turn-y', `${(x - 0.5) * 14}deg`);
    cardRef.current.style.setProperty('--shine-x', `${x * 100}%`);
    cardRef.current.style.setProperty('--shine-y', `${y * 100}%`);
  };

  const settle = () => {
    cardRef.current.style.setProperty('--turn-x', '0deg');
    cardRef.current.style.setProperty('--turn-y', '0deg');
  };

  const subject = encodeURIComponent(topic.subject);
  const body = encodeURIComponent(message.replace(/\n/g, '\r\n'));
  const mailLink = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}&body=${body}`;

  return (
    <main className="contact-page" style={{ '--topic': topic.colour }}>
      <h1 className="contact-title">Contact us</h1>

      <div className="contact-layout">
        <div className="club-card-stage" onPointerMove={tilt} onPointerLeave={settle}>
          <section className="club-card" ref={cardRef} aria-label="Club Artisti details">
            <div className="club-card-face" style={{ background: previousColour }}>
              <span key={topic.id} className="club-card-paint" />
              <span className="club-card-shine" />
            </div>

            <div className="club-card-content">
              <p className="club-card-name">Artisti</p>
              <p className="club-card-address">
                Sikkim Manipal Institute of Technology<br />
                Majhitar, Sikkim 737136
              </p>

              <ul className="club-card-links">
                {LINKS.map(({ label, Icon, url }) => (
                  <li key={label}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      <Icon size={20} aria-hidden="true" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="club-card-email">
                <span>{EMAIL}</span>
                <button type="button" onClick={copyEmail}>
                  {copyState === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                  {copyState === 'copied' ? 'Copied' : 'Copy email'}
                </button>
              </div>
              <p className="club-card-status" role="status">
                {copyState === 'copied' && <span className="visually-hidden">Email address copied</span>}
                {copyState === 'failed' && 'Your browser blocked copying. Select the address instead.'}
              </p>
            </div>

            <img key={topic.id} src={topic.sticker} alt="" className="club-card-sticker" />
          </section>
        </div>

        <section className="composer" aria-labelledby="composer-title">
          <h2 id="composer-title">Write an email</h2>

          <fieldset className="composer-topics">
            <legend>What is it about?</legend>
            {TOPICS.map((t) => (
              <label key={t.id} style={{ '--swatch': t.colour }}>
                <input
                  type="radio"
                  name="topic"
                  checked={t.id === topic.id}
                  onChange={() => chooseTopic(t)}
                />
                <span>{t.label}</span>
              </label>
            ))}
          </fieldset>

          <label className="composer-label" htmlFor="message">Your message</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={topic.hint}
            maxLength={1000}
            rows={7}
          />

          <div className="composer-actions">
            <a className="composer-open" href={mailLink}>
              <Mail size={20} aria-hidden="true" />
              Open in email app
            </a>
            <a className="composer-gmail" href={gmailLink} target="_blank" rel="noopener noreferrer">
              Open in Gmail
            </a>
          </div>
          <p className="composer-note">
            This opens an email to the club with your message filled in. It is sent only when you press send there.
          </p>
        </section>
      </div>
    </main>
  );
};

export default Contact;

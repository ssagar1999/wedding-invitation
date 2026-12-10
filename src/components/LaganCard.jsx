import React, { useEffect, useRef, useState } from 'react';
import { Calendar, CalendarPlus, Clock, Heart, Landmark, MapPin, Navigation, Phone, UtensilsCrossed } from 'lucide-react';
import { Corner, Divider, Lotus } from '../ornaments/Ornaments.jsx';
import { googleCalendarUrl, downloadICS, mapsUrl } from '../lib/calendar.js';
import Reveal from './Reveal.jsx';

const scheduleIcon = (label) =>
  /day|date/i.test(label) ? Calendar : /dinner/i.test(label) ? UtensilsCrossed : Clock;

const Detail = ({ icon: Icon, label, value }) => (
  <div className="detail">
    <span className="detail-ico"><Icon size={18} strokeWidth={1.3} /></span>
    <div>
      <span className="detail-label">{label}</span>
      <span className="detail-value">{value}</span>
    </div>
  </div>
);

export default function LaganCard({ lagan, wedding }) {
  const [calOpen, setCalOpen] = useState(false);
  const calRef = useRef(null);
  const maps = mapsUrl(lagan);

  useEffect(() => {
    if (!calOpen) return;
    const close = (e) => { if (!calRef.current?.contains(e.target)) setCalOpen(false); };
    const esc = (e) => e.key === 'Escape' && setCalOpen(false);
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [calOpen]);

  return (
    <Reveal className="lagan-panel">
      <div className="comp-frame lagan-frame">
        {['tl', 'tr', 'bl', 'br'].map((k) => <Corner key={k} className={`corner ${k}`} />)}
        <div className="comp-inner lagan-inner">
          <div className="lagan-head">
            <span className="ev-count">Jaipur Celebration</span>
            <Lotus width={72} className="lagan-lotus" />
            <h3 className="lagan-title gold-text">{lagan.title}</h3>
            {lagan.tagline && <p className="ev-tag lagan-tag">{lagan.tagline}</p>}
          </div>

          <Divider />

          <div className="lagan-body">
            <div className="lagan-col lagan-left">
              <div className="ev-details lagan-details">
                {lagan.schedule.map((s) => (
                  <Detail key={s.label} icon={scheduleIcon(s.label)} label={s.label} value={s.value} />
                ))}
              </div>
            </div>

            <div className="lagan-col lagan-right">
              <div className="ev-details lagan-details">
                {lagan.host && <Detail icon={Heart} label="Host" value={lagan.host} />}
                {lagan.venue && <Detail icon={Landmark} label="Venue" value={lagan.venue} />}
                {lagan.address && <Detail icon={MapPin} label="Address" value={lagan.address} />}
              </div>

              <div className="ev-actions lagan-actions">
                {maps && (
                  <a className="btn-ghost sm" href={maps} target="_blank" rel="noopener noreferrer">
                    <Navigation size={16} strokeWidth={1.4} /><span>Directions</span>
                  </a>
                )}
                <div className="cal-wrap" ref={calRef}>
                  <button
                    className="btn-ghost sm"
                    onClick={() => setCalOpen((o) => !o)}
                    disabled={!wedding.year}
                    aria-expanded={calOpen}
                    title={wedding.year ? 'Add to calendar' : 'Available once the year is announced'}
                  >
                    <CalendarPlus size={16} strokeWidth={1.4} /><span>Calendar</span>
                  </button>
                  {calOpen && wedding.year && (
                    <div className="cal-pop" role="menu">
                      <a role="menuitem" href={googleCalendarUrl(lagan, wedding)} target="_blank" rel="noopener noreferrer" onClick={() => setCalOpen(false)}>Google Calendar</a>
                      <button role="menuitem" onClick={() => { downloadICS([lagan], wedding); setCalOpen(false); }}>Apple / Outlook (.ics)</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {lagan.rsvp && (
            <div className="rsvp lagan-rsvp">
              <Divider variant="lotus" />
              <p className="rsvp-label">R · S · V · P</p>
              <p className="rsvp-name gold-text">{lagan.rsvp.name}</p>
              <div className="rsvp-phones">
                {lagan.rsvp.phones.map((ph) => (
                  <a key={ph} className="btn-ghost sm" href={`tel:+91${ph}`}>
                    <Phone size={15} strokeWidth={1.4} /><span>{ph}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}

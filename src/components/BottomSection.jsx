import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { skills, CONTACT_EMAIL } from '../constants';

export default function BottomSection({
  showActivity,
  setShowActivity,
  copied,
  copyEmail,
  time,
  activityData,
}) {
  return (
    <section className="bottom">
      <div
        className={`block full morph-outer ${showActivity ? 'show-activity' : ''}`}
        role="button"
        tabIndex={0}
        aria-pressed={showActivity}
        aria-label="Toggle between technical skills and recent activity"
        onClick={() => setShowActivity(!showActivity)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setShowActivity(!showActivity); } }}
      >
        <div className="block-head mono">
          <span>{showActivity ? 'RECENT ACTIVITY' : 'TECHNICAL SKILLS'}</span>
          <span className="mono small press-hint">{showActivity ? 'PRESS → SKILLS' : 'PRESS → ACTIVITY'}</span>
        </div>

        <div className="morph-content">
          <div className="skills-view">
            <div className="skills-grid">
              {skills.map(s => (
                <div key={s.cat} className="skill-row">
                  <span className="skill-cat mono">{s.cat}:</span>
                  <span className="skill-items">{s.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="activity-view" data-active={showActivity}>
            <div className="activity-list">
              {activityData.map((item, i) => (
                <div key={`${i}-${showActivity}`} className="activity">
                  <span className="c-dot" />
                  <div className="activity-content">
                    <span className="activity-repo">{item.repo}:</span>
                    <span className="activity-msg">{item.message}</span>
                  </div>
                  <span className="c-meta mono">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bottom-second-row">
        <div className="block accent small">
          <div className="block-head mono"><span>LET'S CONNECT</span></div>
          <p>Always open to interesting projects and conversations. Currently in Chennai, open to remote.</p>
          <div className="mail-row">
            <a href={`mailto:${CONTACT_EMAIL}`} className="mail-link">{CONTACT_EMAIL}</a>
            <button onClick={copyEmail} className="copy-btn mono" aria-label="Copy email address">{copied ? 'COPIED!' : 'COPY'}</button>
          </div>
          <a href={`mailto:${CONTACT_EMAIL}`} className="cta">Say hello →</a>
        </div>

        <div className="block large">
          <div className="block-head mono"><span>BASED IN</span><span>{time.toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata' })}</span></div>
          <div className="location">
            <div className="loc-big">Chennai, Tamil Nadu</div>
            <div className="loc-sub mono">Chennai, India • GMT+5:30</div>
            <div className="loc-avail mono">OPEN TO WORK • Freelance • Full-time • Remote</div>
            <div className="loc-map">
              <MapContainer
                center={[13.0827, 80.2707]}
                zoom={11}
                zoomControl={false}
                scrollWheelZoom={false}
                dragging={false}
                doubleClickZoom={false}
                boxZoom={false}
                keyboard={false}
                tap={false}
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[13.0827, 80.2707]}>
                  <Popup>Chennai, Tamil Nadu</Popup>
                </Marker>
              </MapContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

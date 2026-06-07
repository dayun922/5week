import React from 'react';

function DetailList({ lions }) {
  return (
    <section className="detail-section">
      <div className="detail-vertical-stack">
        {lions.map((lion) => (
          <article key={`lion-detail-${lion.id}`} className="detail-card">
            <header className="detail-header">
              <h2>{lion.name}</h2>
              <p className="part-indicator">{lion.part}</p>
              <p className="track-indicator">LION TRACK</p>
            </header>
            
            <div className="detail-content">
              <div className="content-group">
                <h3>자기소개</h3>
                <p className="intro-paragraph">{lion.intro}</p>
              </div>

              <div className="content-group">
                <h3>연락처</h3>
                <ul className="bullet-list">
                  <li>Email: {lion.email}</li>
                  <li>Phone: {lion.phone}</li>
                  <li>Website: <a href={lion.website} target="_blank" rel="noreferrer">{lion.website}</a></li>
                </ul>
              </div>

              <div className="content-group">
                <h3>관심 기술</h3>
                <ul className="bullet-list">
                  {lion.skills.map((skill, index) => (
                    <li key={`${lion.id}-skill-${index}`}>{skill}</li>
                  ))}
                </ul>
              </div>

              <div className="content-group">
                <h3>한 마디</h3>
                <p className="msg-paragraph">{lion.msg}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default DetailList;
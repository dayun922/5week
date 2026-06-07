import React from 'react';

function CardList({ lions }) {
  return (
    <section className="summary-section">
      <div className="grid-container">
        {lions.map((lion) => (
          <div 
            key={`lion-card-${lion.id}`} 
            className={`summary-card ${lion.isMe ? 'my-card' : ''}`}
          >
            <div className="image-wrapper">
              {/* 별도의 img 태그 없이 CSS 그라데이션 플레이스홀더 레이아웃 유지 */}
              <div className="photo-placeholder"></div>
              <span className="badge-tag">{lion.badge}</span>
            </div>
            <div className="card-info">
              <h3>{lion.name}</h3>
              <p className={`part-label ${lion.part.toLowerCase()}`}>{lion.part}</p>
              <p className="description">{lion.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CardList;
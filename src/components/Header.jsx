import React from 'react';

function Header({ totalCount }) {
  return (
    <header className="control-panel">
      <div className="control-row">
        <button type="button" id="btn-add-lion">아기 사자 추가</button>
        <button type="button" id="btn-delete-last">마지막 아기 사자 삭제</button>
        <span id="total-count-text">총 {totalCount}명</span>
      </div>
      
      <div className="api-control-row">
        <button type="button">랜덤 1명 추가</button>
        <button type="button">랜덤 5명 추가</button>
        <button type="button">전체 새로고침</button>
        <span className="status-label">준비 완료</span>
      </div>

      <div className="options-container">
        <div className="option-item">
          <label>파트</label>
          <select defaultValue="전체">
            <option value="전체">전체</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Design">Design</option>
          </select>
        </div>
        <div className="option-item">
          <label>정렬</label>
          <select defaultValue="최신추가순">
            <option value="최신추가순">최신추가순</option>
            <option value="이름순">이름순</option>
          </select>
        </div>
        <div className="option-item search-box">
          <label>검색</label>
          <input type="text" placeholder="이름으로 검색" />
        </div>
      </div>
    </header>
  );
}

export default Header;
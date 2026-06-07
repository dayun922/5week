import React from 'react';

function AddForm() {
  return (
    <section className="form-section hidden">
      <form>
        <div className="form-grid">
          <div className="form-group"><label>이름</label><input type="text" /></div>
          <div className="form-group">
            <label>파트</label>
            <select defaultValue="Frontend">
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Design">Design</option>
            </select>
          </div>
          <div className="form-group span-two"><label>관심 기술</label><input type="text" /></div>
          <div className="form-group span-two"><label>한 줄 소개</label><input type="text" /></div>
          <div className="form-group span-two"><label>자기소개</label><textarea rows="3"></textarea></div>
          <div className="form-group"><label>Email</label><input type="email" /></div>
          <div className="form-group"><label>Phone</label><input type="text" /></div>
          <div className="form-group span-two"><label>Website</label><input type="url" /></div>
          <div className="form-group span-two"><label>한 마디</label><input type="text" /></div>
        </div>
        <div className="form-buttons">
          <button type="button">랜덤 값 채우기</button>
          <button type="submit">추가하기</button>
          <button type="button">취소</button>
        </div>
      </form>
    </section>
  );
}

export default AddForm;
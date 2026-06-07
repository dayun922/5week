import React from 'react';
import { lionsData } from './data/lions';
import Header from './components/Header';
import AddForm from './components/AddForm';
import CardList from './components/CardList';
import DetailList from './components/DetailList';
import './styles/style.css';

function App() {
  return (
    <div className="dashboard-wrapper">
      {/* 9명 데이터의 길이를 그대로 전달 */}
      <Header totalCount={lionsData.length} />
      {/* 아기 사자 추가 폼 영역 (상호작용이 없으므로 정적으로 위치하되 CSS hidden 처리) */}
      <AddForm />
      {/* 요약 카드 목록 컴포넌트 */}
      <CardList lions={lionsData} />
      {/* 하단 상세 정보 목록 컴포넌트 */}
      <DetailList lions={lionsData} />
    </div>
  );
}

export default App;
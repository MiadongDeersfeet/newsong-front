import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Home } from './pages/Home';
import { Calendar } from './pages/Calendar';
import { Board } from './pages/Board';
import { WorshipSetlistDetail } from './pages/WorshipSetlistDetail';
import { CellReviewList } from './pages/CellReviewList';
import { CellReviewDetail } from './pages/CellReviewDetail';
import styles from './App.module.css';

function PlaceholderPage({ title }) {
  return (
    <div className={styles.placeholder}>
      <p>{title}</p>
      <p className={styles.placeholderNote}>준비 중인 화면입니다.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className={styles.shell}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/board" element={<Board />} />
            <Route
              path="/board/worship-setlists/:postId"
              element={<WorshipSetlistDetail />}
            />
            <Route path="/calendar" element={<Calendar />} />
            <Route
              path="/calendar/birthdays"
              element={<PlaceholderPage title="이번 달 생일자" />}
            />
            <Route path="/rooms" element={<PlaceholderPage title="모임방" />} />
            <Route path="/profile" element={<PlaceholderPage title="내정보" />} />
            <Route path="/notice" element={<PlaceholderPage title="공지사항" />} />
            <Route path="/prayer-letters" element={<PlaceholderPage title="기도편지" />} />
            <Route path="/cell-reviews" element={<CellReviewList />} />
            <Route path="/cell-reviews/:meetingId" element={<CellReviewDetail />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

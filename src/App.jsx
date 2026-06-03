import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Home } from './pages/Home';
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
            <Route path="/board" element={<PlaceholderPage title="게시판" />} />
            <Route path="/calendar" element={<PlaceholderPage title="캘린더" />} />
            <Route path="/rooms" element={<PlaceholderPage title="모임방" />} />
            <Route path="/profile" element={<PlaceholderPage title="내정보" />} />
            <Route path="/meditations" element={<PlaceholderPage title="매일묵상" />} />
            <Route path="/prayer-letters" element={<PlaceholderPage title="기도편지" />} />
            <Route path="/sermons" element={<PlaceholderPage title="말씀요약" />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

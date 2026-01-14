import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import LiveClassificationPage from './pages/LiveClassificationPage';
import StatisticsPage from './pages/StatisticsPage';
import DatasetInfoPage from './pages/DatasetInfoPage';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/live-classification" element={<LiveClassificationPage />} />
        <Route path="/statistics" element={<StatisticsPage />} />
        <Route path="/dataset" element={<DatasetInfoPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

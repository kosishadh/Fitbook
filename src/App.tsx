import { HashRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import ClassDetailPage from './pages/ClassDetailPage';
import ClassesPage from './pages/ClassesPage';
import GymDetailPage from './pages/GymDetailPage';
import GymsPage from './pages/GymsPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import TrainersPage from './pages/TrainersPage';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/gyms" element={<GymsPage />} />
          <Route path="/gyms/:id" element={<GymDetailPage />} />
          <Route path="/classes" element={<ClassesPage />} />
          <Route path="/classes/:id" element={<ClassDetailPage />} />
          <Route path="/trainers" element={<TrainersPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
import { useState } from 'react';
import Navbar      from './components/Navbar';
import JobsPage    from './pages/JobsPage';
import RegisterPage from './pages/RegisterPage';
import AdminPage   from './pages/AdminPage';

const pages = {
  jobs:     JobsPage,
  register: RegisterPage,
  admin:    AdminPage,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('jobs');

  const Page = pages[currentPage] || JobsPage;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>
        <Page onNavigate={setCurrentPage} />
      </main>
    </div>
  );
}

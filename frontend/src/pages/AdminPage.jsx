import { useState } from 'react';
import { Users, CheckCircle, XCircle, Clock, BarChart2, Search } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import StatsCard from '../components/StatsCard';
import CandidateCard from '../components/CandidateCard';

const INITIAL_CANDIDATES = [
  { id: 1, first_name: 'Priya',    last_name: 'Sharma',  email: 'priya@example.com',   phone: '+91 98000 11111', registration_number: 'CANDFTP-001', status: 'pending'  },
  { id: 2, first_name: 'Rahul',    last_name: 'Verma',   email: 'rahul@example.com',   phone: '+91 98000 22222', registration_number: 'CANDFTP-002', status: 'hired'    },
  { id: 3, first_name: 'Ananya',   last_name: 'Singh',   email: 'ananya@example.com',  phone: '+91 98000 33333', registration_number: 'CANDFTP-003', status: 'rejected' },
  { id: 4, first_name: 'Vikram',   last_name: 'Nair',    email: 'vikram@example.com',  phone: '+91 98000 44444', registration_number: 'CANDFTP-004', status: 'pending'  },
  { id: 5, first_name: 'Sneha',    last_name: 'Patel',   email: 'sneha@example.com',   phone: '+91 98000 55555', registration_number: 'CANDFTP-005', status: 'hired'    },
  { id: 6, first_name: 'Arjun',    last_name: 'Mehta',   email: 'arjun@example.com',   phone: '+91 98000 66666', registration_number: 'CANDFTP-006', status: 'pending'  },
];

const monthlyData = [
  { month: 'Nov', registered: 12, hired: 4 },
  { month: 'Dec', registered: 18, hired: 7 },
  { month: 'Jan', registered: 24, hired: 9 },
  { month: 'Feb', registered: 15, hired: 6 },
  { month: 'Mar', registered: 30, hired: 12 },
  { month: 'Apr', registered: 22, hired: 8 },
];

const PIE_COLORS = ['#3b82f6', '#22c55e', '#ef4444'];

const TABS = ['All', 'Pending', 'Hired', 'Rejected'];

export default function AdminPage() {
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  const [tab, setTab]               = useState('All');
  const [search, setSearch]         = useState('');

  const total    = candidates.length;
  const hired    = candidates.filter(c => c.status === 'hired').length;
  const rejected = candidates.filter(c => c.status === 'rejected').length;
  const pending  = candidates.filter(c => c.status === 'pending').length;

  const pieData = [
    { name: 'Pending',  value: pending  },
    { name: 'Hired',    value: hired    },
    { name: 'Rejected', value: rejected },
  ];

  function handleStatusChange(id, newStatus) {
    setCandidates(prev =>
      prev.map(c => c.id === id ? { ...c, status: newStatus } : c)
    );
  }

  const filtered = candidates.filter(c => {
    const matchesTab    = tab === 'All' || c.status === tab.toLowerCase();
    const matchesSearch = `${c.first_name} ${c.last_name} ${c.email}`.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Manage candidates and track hiring progress</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Total Candidates" value={total}    icon={Users}       color="blue"   trend="+4 this week" />
        <StatsCard label="Hired"            value={hired}    icon={CheckCircle} color="green"  />
        <StatsCard label="Rejected"         value={rejected} icon={XCircle}     color="orange" />
        <StatsCard label="Pending Review"   value={pending}  icon={Clock}       color="purple" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 className="w-5 h-5 text-brand-600" />
            <h2 className="font-semibold text-gray-900">Monthly Overview</h2>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="registered" name="Registered" fill="#93c5fd" radius={[4,4,0,0]} />
              <Bar dataKey="hired"      name="Hired"      fill="#3b82f6" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-4">Status Breakdown</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Candidates list */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Candidates</h2>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search candidates..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 w-full sm:w-56"
              />
            </div>
            {/* Tabs */}
            <div className="flex gap-1">
              {TABS.map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors
                    ${tab === t ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="p-5">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map(c => (
                <CandidateCard key={c.id} candidate={c} onStatusChange={handleStatusChange} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <Users className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p className="font-medium">No candidates found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

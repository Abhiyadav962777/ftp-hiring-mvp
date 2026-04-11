import { useState } from 'react';
import { MapPin, Clock, Briefcase, Search, SlidersHorizontal } from 'lucide-react';
import Button from '../components/Button';

const JOBS = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'TechCorp India',
    location: 'Bangalore, India',
    type: 'Full-time',
    experience: '2-4 years',
    salary: '₹8L - ₹14L',
    tags: ['React', 'Tailwind', 'TypeScript'],
    posted: '2 days ago',
  },
  {
    id: 2,
    title: 'Backend Engineer',
    company: 'StartupX',
    location: 'Remote',
    type: 'Full-time',
    experience: '3-5 years',
    salary: '₹12L - ₹20L',
    tags: ['Node.js', 'PostgreSQL', 'Docker'],
    posted: '1 day ago',
  },
  {
    id: 3,
    title: 'Data Analyst',
    company: 'FinanceHub',
    location: 'Mumbai, India',
    type: 'Contract',
    experience: '1-3 years',
    salary: '₹6L - ₹10L',
    tags: ['Python', 'SQL', 'Power BI'],
    posted: '3 days ago',
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    company: 'CloudBase',
    location: 'Hyderabad, India',
    type: 'Full-time',
    experience: '4-6 years',
    salary: '₹15L - ₹25L',
    tags: ['AWS', 'Kubernetes', 'CI/CD'],
    posted: '5 hours ago',
  },
  {
    id: 5,
    title: 'UI/UX Designer',
    company: 'DesignStudio',
    location: 'Remote',
    type: 'Part-time',
    experience: '2-4 years',
    salary: '₹5L - ₹9L',
    tags: ['Figma', 'Sketch', 'Prototyping'],
    posted: '1 week ago',
  },
  {
    id: 6,
    title: 'Mobile Developer',
    company: 'AppWorks',
    location: 'Pune, India',
    type: 'Full-time',
    experience: '2-5 years',
    salary: '₹10L - ₹18L',
    tags: ['React Native', 'Flutter', 'iOS'],
    posted: '4 days ago',
  },
];

const typeColors = {
  'Full-time': 'bg-green-100 text-green-700',
  'Contract':  'bg-blue-100 text-blue-700',
  'Part-time': 'bg-purple-100 text-purple-700',
};

function JobCard({ job, onApply }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5">
      {/* Top row */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900 text-base">{job.title}</h3>
          <p className="text-sm text-brand-600 font-medium">{job.company}</p>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${typeColors[job.type]}`}>
          {job.type}
        </span>
      </div>

      {/* Meta */}
      <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-3">
        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
        <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" />{job.experience}</span>
        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{job.posted}</span>
      </div>

      {/* Salary */}
      <p className="text-sm font-semibold text-gray-800 mb-3">{job.salary} <span className="font-normal text-gray-400">/ year</span></p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {job.tags.map(tag => (
          <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs font-medium">
            {tag}
          </span>
        ))}
      </div>

      <Button className="w-full" onClick={() => onApply(job)}>
        Apply Now
      </Button>
    </div>
  );
}

export default function JobsPage({ onNavigate }) {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [appliedJob, setAppliedJob] = useState(null);

  const types = ['All', 'Full-time', 'Contract', 'Part-time'];

  const filtered = JOBS.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) ||
                          job.company.toLowerCase().includes(search.toLowerCase()) ||
                          job.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesType = filterType === 'All' || job.type === filterType;
    return matchesSearch && matchesType;
  });

  if (appliedJob) {
    return (
      <div className="max-w-md mx-auto mt-16 text-center px-4">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-10">
          <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center mx-auto mb-4">
            <Briefcase className="w-8 h-8 text-brand-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-1">Applying for</h2>
          <p className="text-brand-600 font-semibold text-lg mb-1">{appliedJob.title}</p>
          <p className="text-gray-500 text-sm mb-6">at {appliedJob.company}</p>
          <p className="text-gray-600 text-sm mb-6">
            Please register as a candidate first to complete your application.
          </p>
          <div className="flex flex-col gap-2">
            <Button onClick={() => onNavigate('register')}>Go to Registration</Button>
            <Button variant="secondary" onClick={() => setAppliedJob(null)}>Back to Jobs</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Open Positions</h1>
        <p className="text-gray-500 text-sm mt-1">{JOBS.length} jobs available — find your next opportunity</p>
      </div>

      {/* Search + Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by title, company, or skill..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-gray-400" />
          {types.map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors
                ${filterType === type ? 'bg-brand-600 text-white' : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'}`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(job => (
            <JobCard key={job.id} job={job} onApply={setAppliedJob} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400">
          <Search className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="font-medium">No jobs found for "{search}"</p>
          <p className="text-sm">Try a different keyword or filter</p>
        </div>
      )}
    </div>
  );
}

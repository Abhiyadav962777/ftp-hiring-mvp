import { User, Phone, Mail, Hash, CheckCircle, XCircle, Clock } from 'lucide-react';
import Button from './Button';

const statusConfig = {
  pending:  { label: 'Pending',  icon: Clock,       className: 'bg-yellow-100 text-yellow-700' },
  hired:    { label: 'Hired',    icon: CheckCircle, className: 'bg-green-100 text-green-700' },
  rejected: { label: 'Rejected', icon: XCircle,     className: 'bg-red-100 text-red-700' },
};

export default function CandidateCard({ candidate, onStatusChange }) {
  const { label, icon: StatusIcon, className } = statusConfig[candidate.status] || statusConfig.pending;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center">
            <User className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{candidate.first_name} {candidate.last_name}</h3>
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${className}`}>
              <StatusIcon className="w-3 h-3" />
              {label}
            </span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-1.5 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Mail className="w-4 h-4 text-gray-400 shrink-0" />
          {candidate.email}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Phone className="w-4 h-4 text-gray-400 shrink-0" />
          {candidate.phone || 'N/A'}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Hash className="w-4 h-4 text-gray-400 shrink-0" />
          {candidate.registration_number}
        </div>
      </div>

      {/* Actions */}
      {onStatusChange && candidate.status === 'pending' && (
        <div className="flex gap-2 pt-3 border-t border-gray-100">
          <Button variant="primary" className="flex-1 text-xs py-1.5" onClick={() => onStatusChange(candidate.id, 'hired')}>
            Hire
          </Button>
          <Button variant="danger" className="flex-1 text-xs py-1.5" onClick={() => onStatusChange(candidate.id, 'rejected')}>
            Reject
          </Button>
        </div>
      )}
    </div>
  );
}

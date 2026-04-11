import { useState } from 'react';
import { UserPlus, CheckCircle } from 'lucide-react';
import InputField from '../components/InputField';
import Button from '../components/Button';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const initialForm = { firstName: '', lastName: '', email: '', phone: '' };

function validate(form) {
  const errors = {};
  if (!form.firstName.trim())        errors.firstName = 'First name is required';
  if (!form.lastName.trim())         errors.lastName  = 'Last name is required';
  if (!form.email.trim())            errors.email     = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                                     errors.email     = 'Enter a valid email';
  if (form.phone && !/^\+?[\d\s\-()]{7,15}$/.test(form.phone))
                                     errors.phone     = 'Enter a valid phone number';
  return errors;
}

export default function RegisterPage() {
  const [form, setForm]       = useState(initialForm);
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [apiError, setApiError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setApiError('');

    try {
      const res = await fetch(`${API}/api/candidates/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Registration failed');

      setSuccess(data.data);
      setForm(initialForm);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="max-w-md mx-auto mt-16 text-center px-4">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-10">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Registered!</h2>
          <p className="text-gray-600 mb-1">Welcome, <strong>{success.first_name} {success.last_name}</strong></p>
          <p className="text-sm text-gray-500 mb-1">{success.email}</p>
          <div className="mt-4 bg-gray-50 rounded-lg px-4 py-3 text-sm font-mono text-brand-700 font-semibold">
            {success.registration_number}
          </div>
          <p className="text-xs text-gray-400 mt-2 mb-6">Save your registration number</p>
          <Button onClick={() => setSuccess(null)} variant="secondary">
            Register Another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto mt-10 px-4">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
        {/* Heading */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-brand-50 rounded-xl">
            <UserPlus className="w-6 h-6 text-brand-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Candidate Registration</h1>
            <p className="text-sm text-gray-500">Fill in your details to apply</p>
          </div>
        </div>

        {apiError && (
          <div className="mb-4 px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="First Name" id="firstName" name="firstName"
              placeholder="John" value={form.firstName}
              onChange={handleChange} error={errors.firstName} required
            />
            <InputField
              label="Last Name" id="lastName" name="lastName"
              placeholder="Doe" value={form.lastName}
              onChange={handleChange} error={errors.lastName} required
            />
          </div>

          <InputField
            label="Email" id="email" name="email" type="email"
            placeholder="john@example.com" value={form.email}
            onChange={handleChange} error={errors.email} required
          />

          <InputField
            label="Phone" id="phone" name="phone" type="tel"
            placeholder="+91 98765 43210" value={form.phone}
            onChange={handleChange} error={errors.phone}
          />

          <Button type="submit" loading={loading} className="w-full mt-2">
            Register Now
          </Button>
        </form>
      </div>
    </div>
  );
}

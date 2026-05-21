import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axios';

const initialForm = {
  companyName: '',
  logo: '',
  location: '',
  city: '',
  foundedOn: '',
  description: '',
};

const Field = ({ label, name, placeholder, required, type = 'text', as, value, onChange, error }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1.5">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {as === 'textarea' ? (
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={4}
        className={`input-field resize-none ${error ? 'input-error' : ''}`}
      />
    ) : (
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`input-field ${error ? 'input-error' : ''}`}
      />
    )}
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const AddCompany = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.companyName.trim()) errs.companyName = 'Company name is required';
    if (!form.location.trim()) errs.location = 'Location is required';
    if (!form.city.trim()) errs.city = 'City is required';
    if (!form.foundedOn.trim()) errs.foundedOn = 'Founded date is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    try {
      await api.post('/companies', form);
      toast.success('🎉 Company added successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Failed to add company');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Add Company</h1>
        <p className="text-gray-500 text-sm mt-1">Register a new company on ReviewRate</p>
      </div>

      <div className="card p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <Field label="Company Name" name="companyName" placeholder="e.g. Graffersid Web and App Development" required value={form.companyName} onChange={handleChange} error={errors.companyName} />
          <Field label="Logo URL" name="logo" placeholder="https://example.com/logo.png" value={form.logo} onChange={handleChange} error={errors.logo} />
          <Field label="Location" name="location" placeholder="816, Shekhar Central, Manorama Ganj, AB road, Indore" required value={form.location} onChange={handleChange} error={errors.location} />
          <Field label="City" name="city" placeholder="Indore" required value={form.city} onChange={handleChange} error={errors.city} />
          <Field label="Founded On" name="foundedOn" placeholder="01-01-2016" required value={form.foundedOn} onChange={handleChange} error={errors.foundedOn} />
          <Field label="Description" name="description" placeholder="Brief description about the company..." as="textarea" value={form.description} onChange={handleChange} error={errors.description} />

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex-1 py-2.5 rounded-lg border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary py-2.5 rounded-lg text-sm"
            >
              {loading ? 'Saving...' : 'Add Company'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCompany;

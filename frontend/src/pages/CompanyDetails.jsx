import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MdLocationOn } from 'react-icons/md';
import { FaTimes, FaStar } from 'react-icons/fa';
import { toast } from 'react-toastify';
import api from '../api/axios';
import RatingStars from '../components/RatingStars';
import ReviewCard from '../components/ReviewCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { getRatingLabel } from '../utils/helpers';

const initialForm = { fullName: '', subject: '', reviewText: '', rating: 4 };

const CompanyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [company, setCompany] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [sortReviews, setSortReviews] = useState('latest');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const fetchCompany = useCallback(async () => {
    try {
      const res = await api.get(`/companies/${id}`);
      setCompany(res.data);
    } catch {
      toast.error('Company not found');
      navigate('/');
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  const fetchReviews = useCallback(async () => {
    setReviewsLoading(true);
    try {
      const res = await api.get(`/reviews/${id}`, { params: { sort: sortReviews } });
      setReviews(res.data.reviews || []);
    } catch {
      toast.error('Failed to load reviews');
    } finally {
      setReviewsLoading(false);
    }
  }, [id, sortReviews]);

  useEffect(() => { fetchCompany(); }, [fetchCompany]);
  useEffect(() => { fetchReviews(); }, [fetchReviews]);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = showModal ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showModal]);

  const validateForm = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.reviewText.trim()) errs.reviewText = 'Review text is required';
    return errs;
  };

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) setFormErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    const errs = validateForm();
    if (Object.keys(errs).length > 0) { setFormErrors(errs); return; }

    setSubmitting(true);
    try {
      await api.post('/reviews', { ...form, companyId: id });
      toast.success('✅ Review submitted!');
      setShowModal(false);
      setForm(initialForm);
      fetchReviews();
      fetchCompany(); // refresh avg rating
    } catch (err) {
      toast.error(err.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setForm(initialForm);
    setFormErrors({});
  };

  if (loading) return <Loader />;
  if (!company) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Company header card */}
      <div className="card p-6 mb-4">
        <div className="flex items-start gap-5">
          {/* Logo */}
          <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gray-800">
            {company.logo ? (
              <img src={company.logo} alt={company.companyName} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white text-3xl font-bold">
                {company.companyName?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold text-gray-900 leading-snug">{company.companyName}</h1>
                <p className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                  <MdLocationOn className="text-gray-400 flex-shrink-0" size={14} />
                  {company.location}
                </p>
                <div className="flex items-center gap-2 mt-2.5">
                  <span className="text-lg font-bold text-gray-900">{(company.avgRating || 0).toFixed(1)}</span>
                  <RatingStars rating={company.avgRating || 0} size="md" />
                  <span className="text-sm text-gray-500">{company.totalReviews || 0} Reviews</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-3 flex-shrink-0">
                <span className="text-xs text-gray-400">Founded on {company.foundedOn}</span>
                <button
                  onClick={() => setShowModal(true)}
                  className="btn-primary text-sm px-5 py-2.5 rounded-lg"
                >
                  + Add Review
                </button>
              </div>
            </div>

            {company.description && (
              <p className="mt-3 text-sm text-gray-500 leading-relaxed">{company.description}</p>
            )}
          </div>
        </div>
      </div>

      {/* Reviews section */}
      <div className="card p-6">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <span className="text-sm text-gray-400">
            Result Found: <span className="font-medium text-gray-600">{reviews.length}</span>
          </span>
          <select
            value={sortReviews}
            onChange={(e) => setSortReviews(e.target.value)}
            className="border border-gray-200 rounded-lg py-1.5 pl-3 pr-7 text-sm focus:outline-none bg-white text-gray-700 cursor-pointer"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 6px center', backgroundSize: '14px', appearance: 'none' }}
          >
            <option value="latest">Latest</option>
            <option value="highest">Highest Rating</option>
            <option value="lowest">Lowest Rating</option>
          </select>
        </div>

        {reviewsLoading ? (
          <Loader />
        ) : reviews.length === 0 ? (
          <EmptyState
            message="No reviews yet"
            subMessage="Be the first to share your experience!"
          />
        ) : (
          reviews.map((review) => (
            <ReviewCard key={review._id} review={review} />
          ))
        )}
      </div>

      {/* Add Review Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <div className="bg-white rounded-2xl w-full max-w-lg relative overflow-hidden shadow-2xl">
            {/* Purple blob decorations */}
            <div
              className="absolute top-0 left-0 w-28 h-28 rounded-full bg-primary"
              style={{ transform: 'translate(-35%, -35%)' }}
            />
            <div
              className="absolute top-4 left-14 w-16 h-16 rounded-full bg-primary/30"
              style={{ zIndex: 1 }}
            />

            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 text-gray-500 hover:text-gray-800 transition-colors p-1"
            >
              <FaTimes size={18} />
            </button>

            <div className="relative z-10 p-8 pt-10">
              <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">Add Review</h2>

              <form onSubmit={handleSubmitReview} className="flex flex-col gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleFormChange('fullName', e.target.value)}
                    placeholder="Enter"
                    className={`input-field ${formErrors.fullName ? 'input-error' : ''}`}
                  />
                  {formErrors.fullName && <p className="text-red-500 text-xs mt-1">{formErrors.fullName}</p>}
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleFormChange('subject', e.target.value)}
                    placeholder="Enter"
                    className={`input-field ${formErrors.subject ? 'input-error' : ''}`}
                  />
                  {formErrors.subject && <p className="text-red-500 text-xs mt-1">{formErrors.subject}</p>}
                </div>

                {/* Review Text */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Enter your Review</label>
                  <textarea
                    value={form.reviewText}
                    onChange={(e) => handleFormChange('reviewText', e.target.value)}
                    placeholder="Description"
                    rows={4}
                    className={`input-field resize-none ${formErrors.reviewText ? 'input-error' : ''}`}
                  />
                  {formErrors.reviewText && <p className="text-red-500 text-xs mt-1">{formErrors.reviewText}</p>}
                </div>

                {/* Star Rating */}
                <div>
                  <p className="text-lg font-bold text-gray-900 mb-2">Rating</p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                          key={star}
                          size={34}
                          className={`cursor-pointer transition-all ${
                            star <= form.rating
                              ? 'text-yellow-400 scale-110'
                              : 'text-gray-200 hover:text-yellow-300'
                          }`}
                          onClick={() => handleFormChange('rating', star)}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500 font-medium">
                      {getRatingLabel(form.rating)}
                    </span>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 btn-primary w-full py-3 rounded-xl text-base font-semibold"
                >
                  {submitting ? 'Saving...' : 'Save'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyDetails;

import { useNavigate } from 'react-router-dom';
import { MdLocationOn } from 'react-icons/md';
import RatingStars from './RatingStars';

const CompanyCard = ({ company }) => {
  const navigate = useNavigate();
  const {
    _id,
    companyName = '',
    logo,
    location,
    foundedOn,
    avgRating = 0,
    totalReviews = 0,
  } = company;

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-5 flex items-center gap-5 shadow-card hover:shadow-card-hover transition-all duration-200">
      {/* Logo */}
      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-800">
        {logo ? (
          <img
            src={logo}
            alt={companyName}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white text-2xl font-bold bg-gray-800">
            {companyName.charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="text-base font-semibold text-gray-900 leading-snug">{companyName}</h3>
        <p className="flex items-center gap-1 text-sm text-gray-500 mt-1">
          <MdLocationOn className="text-gray-400 flex-shrink-0" size={14} />
          <span className="truncate">{location}</span>
        </p>
        <div className="flex items-center gap-2 mt-2">
          <span className="font-semibold text-gray-800 text-sm">{avgRating.toFixed(1)}</span>
          <RatingStars rating={avgRating} size="sm" />
          <span className="text-gray-400 text-sm">{totalReviews} Reviews</span>
        </div>
      </div>

      {/* Right: founded + CTA */}
      <div className="flex-shrink-0 flex flex-col items-end gap-3 min-w-[160px]">
        <span className="text-xs text-gray-400">
          {foundedOn ? `Founded on ${foundedOn}` : ''}
        </span>
        <button
          onClick={() => navigate(`/company/${_id}`)}
          className="bg-gray-800 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-700 active:bg-gray-900 transition-colors whitespace-nowrap"
        >
          Detail Review
        </button>
      </div>
    </div>
  );
};

export default CompanyCard;

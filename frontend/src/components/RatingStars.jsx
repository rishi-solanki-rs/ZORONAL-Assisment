import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

/**
 * RatingStars component
 * @param {number} rating - Current rating value
 * @param {string} size - 'sm' | 'md' | 'lg'
 * @param {boolean} interactive - Enable click selection
 * @param {function} onRate - Callback when star is clicked
 */
const RatingStars = ({ rating = 0, size = 'md', interactive = false, onRate }) => {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-2xl',
  };

  const getStar = (index) => {
    const value = index + 1;
    if (rating >= value) return 'full';
    if (rating >= value - 0.5) return 'half';
    return 'empty';
  };

  return (
    <div className={`flex items-center gap-0.5 ${interactive ? 'cursor-pointer' : ''}`}>
      {[0, 1, 2, 3, 4].map((index) => {
        const type = getStar(index);
        const Icon = type === 'full' ? FaStar : type === 'half' ? FaStarHalfAlt : FaRegStar;
        return (
          <Icon
            key={index}
            className={`
              ${sizeClasses[size]}
              ${type !== 'empty' ? 'text-yellow-400' : 'text-gray-300'}
              ${interactive ? 'hover:text-yellow-400 hover:scale-110 transition-transform' : ''}
            `}
            onClick={() => interactive && onRate && onRate(index + 1)}
          />
        );
      })}
    </div>
  );
};

export default RatingStars;

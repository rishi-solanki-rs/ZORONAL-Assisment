import { useState } from 'react';
import { FaThumbsUp, FaShare } from 'react-icons/fa';
import { toast } from 'react-toastify';
import RatingStars from './RatingStars';
import api from '../api/axios';
import { formatDate, getInitials, stringToColor } from '../utils/helpers';

const ReviewCard = ({ review }) => {
  const { _id, fullName = '', createdAt, subject, reviewText, rating, likes: initialLikes = 0 } = review;
  const [likes, setLikes] = useState(initialLikes);
  const [liking, setLiking] = useState(false);
  const [hasLiked, setHasLiked] = useState(false);

  const initials = getInitials(fullName);
  const colorClass = stringToColor(fullName);

  const handleLike = async () => {
    if (liking || hasLiked) return;
    setLiking(true);
    try {
      const res = await api.patch(`/reviews/like/${_id}`);
      setLikes(res.data.likes);
      setHasLiked(true);
    } catch {
      toast.error('Could not like this review');
    } finally {
      setLiking(false);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: `Review by ${fullName}`, text: reviewText, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success('Link copied to clipboard!');
      }
    } catch {
      toast.error('Could not share');
    }
  };

  return (
    <div className="py-5 border-b border-gray-100 last:border-0">
      <div className="flex items-start justify-between gap-4">
        {/* Avatar + name */}
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${colorClass}`}>
            {initials}
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 text-sm leading-snug">{fullName}</h4>
            <p className="text-xs text-gray-400 mt-0.5">{formatDate(createdAt)}</p>
          </div>
        </div>

        {/* Stars */}
        <RatingStars rating={rating} size="sm" />
      </div>

      {/* Subject */}
      {subject && (
        <p className="mt-3 ml-15 text-sm font-medium text-gray-700">{subject}</p>
      )}

      {/* Review text */}
      <p className="mt-1.5 ml-15 text-sm text-gray-600 leading-relaxed">{reviewText}</p>

      {/* Actions */}
      <div className="flex items-center gap-5 mt-3 ml-15">
        <button
          onClick={handleLike}
          disabled={hasLiked || liking}
          className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${
            hasLiked ? 'text-primary' : 'text-gray-400 hover:text-primary'
          } disabled:cursor-not-allowed`}
        >
          <FaThumbsUp size={12} />
          <span>{likes > 0 ? likes : ''} {likes === 1 ? 'Like' : 'Likes'}</span>
        </button>
        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 text-xs font-medium text-gray-400 hover:text-primary transition-colors"
        >
          <FaShare size={12} />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;

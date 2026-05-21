import { Star, CheckCircle, XCircle, Shield } from 'lucide-react';

const ReviewCard = ({ review }) => {
  const scoreColor =
    review.aiScore >= 70 ? 'emerald' :
    review.aiScore >= 40 ? 'amber' : 'red';

  return (
    <div className="card p-4 animate-fade-in">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="w-9 h-9 bg-indigo-700 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-bold text-white">{review.avatar}</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-gray-200 font-semibold text-sm">{review.user}</span>
              {review.verified && (
                <span className="badge-success text-[10px]">
                  <CheckCircle size={10} />
                  Verified Purchase
                </span>
              )}
            </div>
            <span className="text-gray-500 text-xs">{review.date}</span>
          </div>

          {/* Stars */}
          <div className="flex mt-1 mb-2">
            {[1, 2, 3, 4, 5].map(s => (
              <Star
                key={s}
                size={13}
                className={s <= review.rating ? 'star-filled fill-current' : 'star-empty'}
              />
            ))}
          </div>

          <p className="text-gray-300 text-sm leading-relaxed">{review.text}</p>

          {/* AI Score */}
          <div className="mt-3 flex items-center gap-2">
            <div className={`flex items-center gap-1.5 bg-${scoreColor}-500/10 border border-${scoreColor}-500/20 px-2.5 py-1 rounded-lg`}>
              <Shield size={12} className={`text-${scoreColor}-400`} />
              <span className={`text-${scoreColor}-400 text-xs font-semibold`}>
                AI Score: {review.aiScore}/100
              </span>
            </div>
            {review.isGenuine ? (
              <div className="flex items-center gap-1 text-emerald-400 text-xs">
                <CheckCircle size={12} />
                Genuine Review
              </div>
            ) : (
              <div className="flex items-center gap-1 text-red-400 text-xs">
                <XCircle size={12} />
                Potentially Fake
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;

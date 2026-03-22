import { Star } from 'lucide-react';

type RatingStarsProps = {
  rating: number;
  reviewsCount?: number;
  showValue?: boolean;
  size?: number;
};

const RatingStars = ({
  rating,
  reviewsCount,
  showValue = true,
  size = 16,
}: RatingStarsProps) => (
  <div className="flex items-center gap-2 text-sm text-stone-500">
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = rating >= index + 0.75;

        return (
          <Star
            key={index}
            size={size}
            className={filled ? 'fill-amber-400 text-amber-400' : 'fill-transparent text-stone-300'}
          />
        );
      })}
    </div>
    {showValue ? <span className="font-semibold text-stone-700">{rating.toFixed(1)}</span> : null}
    {typeof reviewsCount === 'number' ? <span>({reviewsCount})</span> : null}
  </div>
);

export default RatingStars;

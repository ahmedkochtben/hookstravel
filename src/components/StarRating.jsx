export default function StarRating({ rating }) {
  const full = Math.round(rating)
  return (
    <span className="star-rating">
      {'★'.repeat(full)}{'☆'.repeat(5 - full)}
      <span className="rating-number">{rating.toFixed(1)}</span>
    </span>
  )
}

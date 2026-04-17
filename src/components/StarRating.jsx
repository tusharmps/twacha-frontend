export default function StarRating({ rating, size = ".85rem" }) {
  return (
    <span>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="star" style={{ fontSize: size }}>
          {i <= Math.floor(rating) ? "★" : "☆"}
        </span>
      ))}
    </span>
  );
}

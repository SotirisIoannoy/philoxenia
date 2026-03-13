import AmenityTag from "./AmenityTag.jsx";

export default function PropertyCard({ property, onView }) {
  const {
    name,
    location,
    pricePerNight,
    maxGuests,
    bedrooms,
    bathrooms,
    imageUrl,
    amenities = []
  } = property;

  return (
    <article className="property-card">
      <div className="property-image">
        {imageUrl ? (
          <img src={imageUrl} alt={name} />
        ) : (
          <div className="image-placeholder">Image coming soon</div>
        )}
      </div>
      <div className="property-content">
        <div className="property-header">
          <h3>{name}</h3>
          <span className="property-location">{location}</span>
        </div>
        <div className="property-meta">
          <span>{bedrooms || 0} bedrooms</span>
          <span>{bathrooms || 0} baths</span>
          <span>{maxGuests || 0} guests</span>
        </div>
        <div className="property-price">From EUR {pricePerNight || "--"} / night</div>
        <div className="property-amenities">
          {amenities.slice(0, 4).map((amenity) => (
            <AmenityTag key={amenity} label={amenity} />
          ))}
        </div>
        <button className="button" type="button" onClick={() => onView(property)}>
          View details
        </button>
      </div>
    </article>
  );
}

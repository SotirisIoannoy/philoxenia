import { useEffect, useMemo, useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import PropertyCard from "../components/PropertyCard.jsx";
import BookingForm from "../components/BookingForm.jsx";
import Modal from "../components/Modal.jsx";
import AmenityTag from "../components/AmenityTag.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { getProperties } from "../services/api.js";

export default function PublicPage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [amenity, setAmenity] = useState("All");
  const [activeProperty, setActiveProperty] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await getProperties();
        if (active) {
          setProperties(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Failed to load properties");
          setProperties([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const amenities = useMemo(() => {
    const set = new Set();
    properties.forEach((property) => {
      (property.amenities || []).forEach((item) => set.add(item));
    });
    return ["All", ...Array.from(set)];
  }, [properties]);

  const filtered = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch =
        property.name?.toLowerCase().includes(search.toLowerCase()) ||
        property.location?.toLowerCase().includes(search.toLowerCase());
      const matchesAmenity =
        amenity === "All" || (property.amenities || []).includes(amenity);
      return matchesSearch && matchesAmenity;
    });
  }, [properties, search, amenity]);

  return (
    <div className="page">
      <Header />
      <main className="content">
        <section className="hero">
          <div>
            <p className="eyebrow">Property management for boutique hosts</p>
            <h1>Stay-ready villas, managed with clarity.</h1>
            <p className="hero-subtitle">
              Philoxenia Lite gives small rental teams a clean, file-based system for
              listing homes and capturing booking requests.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#properties">
                Explore properties
              </a>
              <a className="button ghost" href="#booking">
                Request a booking
              </a>
            </div>
          </div>
          <div className="hero-card">
            <h3>Quick overview</h3>
            <ul>
              <li>Curated villas with full amenities</li>
              <li>Fast booking requests in one step</li>
              <li>Admin dashboard with approvals</li>
            </ul>
          </div>
        </section>

        <section className="panel" id="properties">
          <div className="panel-header">
            <h2>Available properties</h2>
            <p>Filter by location or amenity and view detailed highlights.</p>
          </div>
          <div className="filters">
            <label className="form-field">
              Search
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Mykonos, Athens, villa name..."
              />
            </label>
            <label className="form-field">
              Amenity
              <select value={amenity} onChange={(event) => setAmenity(event.target.value)}>
                {amenities.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {loading && <div className="panel-message">Loading properties...</div>}
          {error && <div className="panel-error">{error}</div>}

          {!loading && !error && filtered.length === 0 && (
            <EmptyState
              title="No properties match your search"
              description="Try removing filters or updating the search term."
            />
          )}

          <div className="grid">
            {filtered.map((property) => (
              <PropertyCard
                key={property.id ?? property.name}
                property={property}
                onView={(item) => setActiveProperty(item)}
              />
            ))}
          </div>
        </section>

        <BookingForm properties={properties} onSuccess={() => null} />
      </main>
      <Footer />

      <Modal
        isOpen={Boolean(activeProperty)}
        onClose={() => setActiveProperty(null)}
        title={activeProperty?.name || "Property details"}
      >
        {activeProperty && (
          <div className="modal-content">
            <div className="modal-image">
              {activeProperty.imageUrl ? (
                <img src={activeProperty.imageUrl} alt={activeProperty.name} />
              ) : (
                <div className="image-placeholder">Image coming soon</div>
              )}
            </div>
            <div>
              <p className="modal-location">{activeProperty.location}</p>
              <p>{activeProperty.description || "No description provided."}</p>
              <div className="modal-meta">
                <span>{activeProperty.bedrooms || 0} bedrooms</span>
                <span>{activeProperty.bathrooms || 0} baths</span>
                <span>{activeProperty.maxGuests || 0} guests</span>
              </div>
              <div className="modal-amenities">
                {(activeProperty.amenities || []).map((item) => (
                  <AmenityTag key={item} label={item} />
                ))}
              </div>
              <div className="modal-price">EUR {activeProperty.pricePerNight || "--"} / night</div>
              <a className="button primary" href="#booking" onClick={() => setActiveProperty(null)}>
                Request booking
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

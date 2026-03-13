import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import AnalyticsCard from "../components/AnalyticsCard.jsx";
import BookingsTable from "../components/BookingsTable.jsx";
import PropertiesTable from "../components/PropertiesTable.jsx";
import PropertyForm from "../components/PropertyForm.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { logout } from "../services/auth.js";
import {
  createProperty,
  deleteBooking,
  deleteProperty,
  getBookings,
  getProperties,
  updateBooking,
  updateProperty
} from "../services/api.js";

export default function AdminDashboard() {
  const [tab, setTab] = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingProperty, setEditingProperty] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const [bookingsData, propertiesData] = await Promise.all([
          getBookings(),
          getProperties()
        ]);
        if (active) {
          setBookings(Array.isArray(bookingsData) ? bookingsData : []);
          setProperties(Array.isArray(propertiesData) ? propertiesData : []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Failed to load dashboard data");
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

  const enrichedBookings = useMemo(() => {
    const lookup = new Map(properties.map((property) => [property.id, property.name]));
    return bookings.map((booking) => ({
      ...booking,
      propertyName: lookup.get(booking.propertyId) || booking.propertyName
    }));
  }, [bookings, properties]);

  const metrics = useMemo(() => {
    const total = bookings.length;
    const pending = bookings.filter((booking) => booking.status === "Pending").length;
    const approved = bookings.filter((booking) => booking.status === "Approved").length;
    const rejected = bookings.filter((booking) => booking.status === "Rejected").length;
    return { total, pending, approved, rejected };
  }, [bookings]);

  async function handleStatusChange(booking, status) {
    try {
      const { propertyName, ...payload } = booking;
      const updated = await updateBooking(booking.id, { ...payload, status });
      setBookings((prev) => prev.map((item) => (item.id === booking.id ? updated : item)));
    } catch (err) {
      setError(err.message || "Failed to update booking");
    }
  }

  async function handleDeleteBooking(booking) {
    if (!window.confirm("Delete this booking?")) {
      return;
    }
    try {
      await deleteBooking(booking.id);
      setBookings((prev) => prev.filter((item) => item.id !== booking.id));
    } catch (err) {
      setError(err.message || "Failed to delete booking");
    }
  }

  async function handleSaveProperty(payload) {
    try {
      if (editingProperty) {
        const updated = await updateProperty(editingProperty.id, {
          ...payload,
          id: editingProperty.id
        });
        setProperties((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      } else {
        const created = await createProperty(payload);
        setProperties((prev) => [...prev, created]);
      }
      setEditingProperty(null);
    } catch (err) {
      setError(err.message || "Failed to save property");
    }
  }

  async function handleDeleteProperty(property) {
    if (!window.confirm("Delete this property?")) {
      return;
    }
    try {
      await deleteProperty(property.id);
      setProperties((prev) => prev.filter((item) => item.id !== property.id));
    } catch (err) {
      setError(err.message || "Failed to delete property");
    }
  }

  function handleLogout() {
    logout();
    navigate("/admin");
  }

  return (
    <div className="page">
      <Header />
      <main className="content">
        <section className="dashboard-header">
          <div>
            <p className="eyebrow">Admin dashboard</p>
            <h1>Manage bookings and villas</h1>
            <p className="hero-subtitle">
              Approve requests, monitor pipeline health, and keep your property list updated.
            </p>
          </div>
          <div className="dashboard-actions">
            <button className="button ghost" type="button" onClick={handleLogout}>
              Log out
            </button>
          </div>
        </section>

        <section className="analytics-grid">
          <AnalyticsCard label="Total bookings" value={metrics.total} />
          <AnalyticsCard label="Pending requests" value={metrics.pending} />
          <AnalyticsCard label="Approved" value={metrics.approved} />
          <AnalyticsCard label="Rejected" value={metrics.rejected} />
        </section>

        <section className="panel">
          <div className="panel-tabs">
            <button
              className={`tab ${tab === "bookings" ? "active" : ""}`}
              type="button"
              onClick={() => setTab("bookings")}
            >
              Bookings
            </button>
            <button
              className={`tab ${tab === "properties" ? "active" : ""}`}
              type="button"
              onClick={() => setTab("properties")}
            >
              Properties
            </button>
          </div>

          {error && <div className="panel-error">{error}</div>}
          {loading && <div className="panel-message">Loading dashboard...</div>}

          {!loading && tab === "bookings" && (
            <div>
              {enrichedBookings.length === 0 ? (
                <EmptyState
                  title="No bookings yet"
                  description="Booking requests will appear here once submitted."
                />
              ) : (
                <BookingsTable
                  bookings={enrichedBookings}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDeleteBooking}
                />
              )}
            </div>
          )}

          {!loading && tab === "properties" && (
            <div>
              <div className="panel-header">
                <div>
                  <h2>Property management</h2>
                  <p>Add new listings or update existing villas.</p>
                </div>
                <button className="button" type="button" onClick={() => setEditingProperty(null)}>
                  New property
                </button>
              </div>

              <PropertyForm
                initialValue={editingProperty}
                onSubmit={handleSaveProperty}
                onCancel={() => setEditingProperty(null)}
              />

              {properties.length === 0 ? (
                <EmptyState
                  title="No properties yet"
                  description="Create your first listing to populate the public page."
                />
              ) : (
                <PropertiesTable
                  properties={properties}
                  onEdit={setEditingProperty}
                  onDelete={handleDeleteProperty}
                />
              )}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

import { useMemo, useState } from "react";
import { createBooking } from "../services/api.js";

const initialState = {
  guestName: "",
  email: "",
  propertyId: "",
  checkIn: "",
  checkOut: ""
};

export default function BookingForm({ properties = [], onSuccess }) {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const noProperties = properties.length === 0;

  const propertyOptions = useMemo(() => {
    return properties.map((property) => {
      const name = property.name || "Property";
      const location = property.location ? ` - ${property.location}` : "";
      return {
        id: property.id ?? property._id ?? property.name ?? name,
        label: `${name}${location}`
      };
    });
  }, [properties]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ state: "loading", message: "" });

    try {
      await createBooking({
        guestName: form.guestName,
        email: form.email,
        propertyId: form.propertyId,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        status: "Pending"
      });
      setStatus({ state: "success", message: "Booking request submitted." });
      setForm(initialState);
      onSuccess?.();
    } catch (error) {
      setStatus({ state: "error", message: error.message || "Submission failed." });
    }
  }

  return (
    <section className="panel" id="booking">
      <div className="panel-header">
        <h2>Request a booking</h2>
        <p>Submit your preferred dates and we will confirm availability.</p>
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label className="form-field">
          Guest name
          <input
            type="text"
            name="guestName"
            value={form.guestName}
            onChange={updateField}
            placeholder="Alexandros Papas"
            required
          />
        </label>
        <label className="form-field">
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={updateField}
            placeholder="guest@email.com"
            required
          />
        </label>
        <label className="form-field">
          Property
          <select
            name="propertyId"
            value={form.propertyId}
            onChange={updateField}
            required
            disabled={noProperties}
          >
            <option value="">Select a property</option>
            {propertyOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="form-field">
          Check-in date
          <input
            type="date"
            name="checkIn"
            value={form.checkIn}
            onChange={updateField}
            required
          />
        </label>
        <label className="form-field">
          Check-out date
          <input
            type="date"
            name="checkOut"
            value={form.checkOut}
            onChange={updateField}
            required
          />
        </label>
        <div className="form-actions">
          <button
            className="button primary"
            type="submit"
            disabled={status.state === "loading" || noProperties}
          >
            {status.state === "loading" ? "Submitting..." : "Send request"}
          </button>
          {noProperties && <span className="form-error">No properties available yet.</span>}
          {status.state === "success" && (
            <span className="form-success">{status.message}</span>
          )}
          {status.state === "error" && <span className="form-error">{status.message}</span>}
        </div>
      </form>
    </section>
  );
}

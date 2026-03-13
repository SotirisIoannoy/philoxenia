import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  location: "",
  pricePerNight: "",
  maxGuests: "",
  bedrooms: "",
  bathrooms: "",
  imageUrl: "",
  amenities: "",
  description: ""
};

export default function PropertyForm({ initialValue, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialValue) {
      setForm({
        ...emptyForm,
        ...initialValue,
        amenities: (initialValue.amenities || []).join(", ")
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialValue]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const payload = {
      ...form,
      pricePerNight: Number(form.pricePerNight),
      maxGuests: Number(form.maxGuests),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      amenities: form.amenities
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    };
    onSubmit(payload);
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label className="form-field">
        Property name
        <input name="name" value={form.name} onChange={updateField} required />
      </label>
      <label className="form-field">
        Location
        <input name="location" value={form.location} onChange={updateField} required />
      </label>
      <label className="form-field">
        Price per night (EUR)
        <input
          name="pricePerNight"
          type="number"
          min="0"
          value={form.pricePerNight}
          onChange={updateField}
          required
        />
      </label>
      <label className="form-field">
        Max guests
        <input
          name="maxGuests"
          type="number"
          min="1"
          value={form.maxGuests}
          onChange={updateField}
          required
        />
      </label>
      <label className="form-field">
        Bedrooms
        <input
          name="bedrooms"
          type="number"
          min="0"
          value={form.bedrooms}
          onChange={updateField}
        />
      </label>
      <label className="form-field">
        Bathrooms
        <input
          name="bathrooms"
          type="number"
          min="0"
          value={form.bathrooms}
          onChange={updateField}
        />
      </label>
      <label className="form-field span-2">
        Amenities (comma separated)
        <input name="amenities" value={form.amenities} onChange={updateField} />
      </label>
      <label className="form-field span-2">
        Image URL
        <input name="imageUrl" value={form.imageUrl} onChange={updateField} />
      </label>
      <label className="form-field span-2">
        Description
        <textarea name="description" rows="3" value={form.description} onChange={updateField} />
      </label>
      <div className="form-actions">
        <button className="button primary" type="submit">
          Save property
        </button>
        <button className="button ghost" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

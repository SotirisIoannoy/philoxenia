const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function getProperties() {
  return request("/api/properties");
}

export function createProperty(payload) {
  return request("/api/properties", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function updateProperty(id, payload) {
  return request(`/api/properties/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}

export function deleteProperty(id) {
  return request(`/api/properties/${id}`, {
    method: "DELETE"
  });
}

export function getBookings() {
  return request("/api/bookings");
}

export function createBooking(payload) {
  return request("/api/bookings", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function updateBooking(id, payload) {
  return request(`/api/bookings/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}

export function deleteBooking(id) {
  return request(`/api/bookings/${id}`, {
    method: "DELETE"
  });
}

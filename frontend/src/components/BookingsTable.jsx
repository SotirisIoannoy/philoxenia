import StatusPill from "./StatusPill.jsx";

export default function BookingsTable({ bookings, onStatusChange, onDelete }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Guest</th>
            <th>Property</th>
            <th>Check-in</th>
            <th>Check-out</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id}>
              <td>{booking.guestName}</td>
              <td>{booking.propertyName || booking.propertyId}</td>
              <td>{booking.checkIn}</td>
              <td>{booking.checkOut}</td>
              <td>
                <StatusPill status={booking.status} />
              </td>
              <td className="table-actions">
                <button
                  className="button small"
                  type="button"
                  onClick={() => onStatusChange(booking, "Approved")}
                >
                  Approve
                </button>
                <button
                  className="button small ghost"
                  type="button"
                  onClick={() => onStatusChange(booking, "Rejected")}
                >
                  Reject
                </button>
                <button
                  className="button small danger"
                  type="button"
                  onClick={() => onDelete(booking)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

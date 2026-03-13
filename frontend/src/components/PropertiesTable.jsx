export default function PropertiesTable({ properties, onEdit, onDelete }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Location</th>
            <th>Guests</th>
            <th>Price / night</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {properties.map((property) => (
            <tr key={property.id ?? property.name}>
              <td>{property.name}</td>
              <td>{property.location}</td>
              <td>{property.maxGuests}</td>
              <td>EUR {property.pricePerNight}</td>
              <td className="table-actions">
                <button className="button small" type="button" onClick={() => onEdit(property)}>
                  Edit
                </button>
                <button className="button small danger" type="button" onClick={() => onDelete(property)}>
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

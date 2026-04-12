function OfficerList({ officers }) {
  if (!officers.length) {
    return <p className="empty-state">No officers added yet.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="drivers-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Badge Number</th>
            <th>Station</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {officers.map((officer) => (
            <tr key={officer.officer_id}>
              <td>{officer.officer_id}</td>
              <td>{officer.name}</td>
              <td>{officer.badge_number}</td>
              <td>{officer.station ?? "-"}</td>
              <td>{officer.phone ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OfficerList;

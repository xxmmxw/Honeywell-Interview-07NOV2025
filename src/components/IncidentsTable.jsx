import React from 'react';
import IncidentRow from './IncidentRow';
import '../styles/IncidentsTable.css'; // or use a CSS module

function IncidentsTable({ incidents }) {
  return (
    <table className="incidents-table">
      <thead>
        <tr>
          <th></th>
          <th>Incident Name</th>
          <th>Date and Time</th>
          <th>Priority</th>
          <th>Location Name</th>
        </tr>
      </thead>
      <tbody>
        {incidents.map((incident) => (
          <IncidentRow key={incident.id} incident={incident} />
        ))}
      </tbody>
    </table>
  );
}

export default IncidentsTable;

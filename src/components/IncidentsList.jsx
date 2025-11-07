import React from 'react';
import alarmHigh from '../img/alarm-high.svg';
import alarmMedium from '../img/alarm-medium.svg';
import alarmLow from '../img/alarm-low.svg';
import '../styles/IncidentsList.css'; // or use a CSS module

function IncidentsList({ incidents }) {
  const getPriorityDetails = (priority) => {
    switch (priority) {
      case 1:
        return { label: 'High', icon: alarmHigh };
      case 2:
        return { label: 'Medium', icon: alarmMedium };
      case 3:
        return { label: 'Low', icon: alarmLow };
      default:
        return { label: 'Unknown', icon: '' };
    }
  };

  return (
    <div className="incidents-list">
      {incidents.map((incident) => {
        const { label, icon } = getPriorityDetails(incident.priority);
        const localDateTime = new Date(incident.datetime).toLocaleString();

        return (
          <div className="incident-card" key={incident.id}>
            <div className="incident-header">
              {icon && <img src={icon} alt={label} width="20" />}
              <span className="incident-priority">{label}</span>
            </div>
            <div className="incident-details">
              <div className="incident-name">{incident.name}</div>
              <div className="incident-datetime">{localDateTime}</div>
              <div className="incident-location">{incident.locationName}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default IncidentsList;

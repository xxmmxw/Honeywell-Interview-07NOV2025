import React from 'react';
import alarmHigh from '../img/alarm-high.svg';
import alarmMedium from '../img/alarm-medium.svg';
import alarmLow from '../img/alarm-low.svg';

function IncidentRow({ incident }) {
  const { id, name, datetime , priority, locationName } = incident;

  // Map priority to label and icon
  let priorityLabel = '';
  let priorityIcon = '';
  switch (priority) {
    case 1:
      priorityLabel = 'High';
      priorityIcon = alarmHigh;
      break;
    case 2:
      priorityLabel = 'Medium';
      priorityIcon = alarmMedium;
      break;
    case 3:
      priorityLabel = 'Low';
      priorityIcon = alarmLow;
      break;
    default:
      priorityLabel = 'Unknown';
  }

  const localDateTime = new Date(datetime).toLocaleString();

  return (
    <tr className="incident-row" data-id={id}>
      <td>
        {priorityIcon && <img src={priorityIcon} alt={priorityLabel} width="20" />}
      </td>
      <td>{name}</td>
      <td>{localDateTime}</td>
      <td>{priorityLabel}</td>
      <td>{locationName}</td>
    </tr>
  );
}

export default IncidentRow;

import React, { useState, useEffect } from 'react';
import { getLocations, getIncidentsByLocationId } from './service/api';
import IncidentsTable from './components/IncidentsTable';
import IncidentsList from './components/IncidentsList';
import './styles/main.css'; // optional global styles

function App() {
  const [incidents, setIncidents] = useState([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    // Fetch all incidents
    const fetchAllIncidents = async () => {
      try {
        const locations = await getLocations(); // e.g. [{ id: 'T1', name: 'T1 Lobby' }, ...]
        //console.log('Locations fetched:', locations); // Debug: Print fetched locations
        let allIncidents = [];

        for (const loc of locations) {
          const locationIncidents = await getIncidentsByLocationId(loc.id);
          // attach location info to each incident for easy display
          //console.log(`Incidents for location ${loc.id}:`, locationIncidents); // Debug: Print incidents for this location
          const enrichedIncidents = locationIncidents.map((incident) => ({
            ...incident,
            locationName: loc.name,
          }));

          //console.log(`Enriched incidents for location ${loc.id}:`, enrichedIncidents); // Debug: Enriched incidents
          allIncidents.push(...enrichedIncidents);
        }
        //console.log('All incidents (combined):', allIncidents); // Debug: Combined incidents before deduplication
        // Remove duplicates by Id
        const uniqueIncidentsMap = {};
        allIncidents.forEach((incident) => {
          uniqueIncidentsMap[incident.id] = incident;
        });
        let uniqueIncidents = Object.values(uniqueIncidentsMap);
        //console.log('Unique incidents:', uniqueIncidents); // Debug: Incidents after removing duplicates

        // Sort: Priority ascending, DateTime descending
        uniqueIncidents.sort((a, b) => {
          // First by Priority (ascending)
          if (a.priority !== b.priority) {
            return a.priority - b.priority;
          }
          // Then by DateTime (descending)
          return new Date(b.datetime) - new Date(a.datetime);
        });
        //console.log('Sorted incidents:', uniqueIncidents); // Debug: Incidents after sorting
        setIncidents(uniqueIncidents);
      } catch (error) {
        console.error('Error fetching incidents:', error);
      }
    };

    fetchAllIncidents();
  }, []);

  // Listen for window resize to switch between table and list
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 600;

  return (
    <div className="app-container">
      <h1>Incidents</h1>
      {isMobile ? (
        <IncidentsList incidents={incidents} />
      ) : (
        <IncidentsTable incidents={incidents} />
      )}
    </div>
  );
}

export default App;

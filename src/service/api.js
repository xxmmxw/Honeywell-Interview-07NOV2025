// src/service/api.js

// Import the fake API module
import fakeApi from './fake-api.js_rem';

// Re-export the functions for use in your app
export const getLocations = fakeApi.getLocations;
export const getIncidentsByLocationId = fakeApi.getIncidentsByLocationId;

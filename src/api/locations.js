import api from "./client";

export const getLocations = async () => {
  const response = await api.get("/locations");
  return response.data.locations;
};

export const getLocationById = async (locationId) => {
  const response = await api.get(`/locations/${locationId}`);
  return response.data.location;
};

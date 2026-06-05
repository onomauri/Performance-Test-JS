import { http } from "@/api/http";

/**

* Validation algorithm: Checks if a workspace is available.

* Prevents overlapping schedules on the same date.

* Mathematical rule: (StartA < EndB) AND (EndA > StartB)

*/
export const checkAvailability = async (workspace, date, startHour, endHour, excludeId = null) => {

// Retrieves existing reservations for that specific workspace and date

const existing = await http.get(`/reservations?workspace=${workspace}&date=${date}`);

// Checks for time overlaps

const hasOverlap = existing.some((res) => {

// If we are editing, we ignore the current reservation to avoid conflicts

if (excludeId && res.id == excludeId) return false;

return startHour < res.endHour && endHour > res.startHour;

});

return !hasOverlap; // Returns true if available, false if there is a conflict

};

/**

* Gets the list of reservations.

* @param {number|string|null} userId - If an ID is passed, filters by that user (for collaborators).

*/
export const getReservations = async (userId = null) => {

if (userId) {

return await http.get(`/reservations?userId=${userId}`);

}

return await http.get("/reservations");

};

/**

* Registers a new reservation with an initial status of 'pending'.

*/
export const createReservation = async (data) => {

const isAvailable = await checkAvailability(data.workspace, data.date, data.startHour, data.endHour);

if (!isAvailable) {

throw new Error("The selected workspace is already reserved for that time.");

}

const payload = { ...data, status: "pending" };

return await http.post("/reservations", payload);

};

/**

* Updates an existing reservation by checking availability first.

*/
export const updateReservation = async (id, data) => {
  const isAvailable = await checkAvailability(data.workspace, data.date, data.startHour, data.endHour, id);
  if (!isAvailable) {
    throw new Error("The selected workspace is already reserved at that time.");
  }
  return await http.put(`/reservations/${id}`, data);
};

/**
 * Delete or cancel a reservation.
 */
export const deleteReservation = async (id) => {
  return await http.delete(`/reservations/${id}`);
};
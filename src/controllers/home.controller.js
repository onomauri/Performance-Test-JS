import { getSession } from "@/utils.js";
import { 
  getReservations, 
  createReservation, 
  updateReservation, 
  deleteReservation 
} from "@/services/reservations.service.js";

/**
 * Controller orchestration layer for the Dashboard/Home view.
 * Handles DOM references, listeners, metrics rendering, and modal updates.
 */
export const homeController = async () => {
  const user = getSession();
  if (!user) return;

  // DOM elements cache references
  const container = document.querySelector("#reservationsContainer");
  const modal = document.querySelector("#reservationModal");
  const form = document.querySelector("#reservationForm");
  const modalTitle = document.querySelector("#modalTitle");
  const btnOpenModal = document.querySelector("#btnOpenModal");
  const btnCloseModal = document.querySelector("#btnCloseModal");
  const btnCancelModal = document.querySelector("#btnCancelModal");

  /**
   * Refreshes the reservations grid view inside the DOM container.
   */
  const renderReservations = async () => {
    try {
      // Admin reads everything, standard users fetch only their matching user ID entries
      const data = user.role === "admin" ? await getReservations() : await getReservations(user.id);
      
      if (!container) return;
      if (!data || data.length === 0) {
        container.innerHTML = `
          <div class="w-full text-center py-8 col-span-2">
            <p class="text-slate-400 text-sm">No reservations found matching this account context.</p>
          </div>
        `;
        return;
      }

      // Render cards dynamically map-reducing the dataset
      container.innerHTML = data.map((res) => {
        const isPending = res.status === "pending";
        const isAdminRole = user.role === "admin";
        
        // Compute status styling badges
        let badgeColor = "bg-yellow-100 text-yellow-800";
        if (res.status === "approved") badgeColor = "bg-green-100 text-green-800";
        if (res.status === "rejected") badgeColor = "bg-red-100 text-red-800";

        // Determine permissions for standard users vs administrative actions
        const canEditOrDelete = isAdminRole || isPending;

        return `
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div class="flex justify-between items-start mb-2">
                <h4 class="font-bold text-lg text-slate-800">${res.workspace}</h4>
                <span class="text-xs font-semibold px-2.5 py-1 rounded-full ${badgeColor} capitalize">${res.status}</span>
              </div>
              <p class="text-sm text-slate-600 mb-1"><strong>Reason:</strong> ${res.reason}</p>
              <p class="text-xs text-slate-500 mb-1"><strong>Date:</strong> ${res.date}</p>
              <p class="text-xs text-slate-500"><strong>Time window:</strong> ${res.startHour} - ${res.endHour}</p>
              ${isAdminRole ? `<p class="text-xs text-blue-600 mt-2 font-medium">User Assignment ID: ${res.userId}</p>` : ""}
            </div>
            
            <div class="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-2 justify-end">
              ${isAdminRole && isPending ? `
                <button data-id="${res.id}" data-action="approve" class="px-3 py-1.5 bg-emerald-600 text-white text-xs font-medium rounded hover:bg-emerald-700 transition-colors">Approve</button>
                <button data-id="${res.id}" data-action="reject" class="px-3 py-1.5 bg-rose-600 text-white text-xs font-medium rounded hover:bg-rose-700 transition-colors">Reject</button>
              ` : ""}

              ${canEditOrDelete ? `
                <button data-id="${res.id}" data-action="edit" class="px-3 py-1.5 bg-amber-500 text-white text-xs font-medium rounded hover:bg-amber-600 transition-colors">Edit</button>
                <button data-id="${res.id}" data-action="delete" class="px-3 py-1.5 bg-slate-700 text-white text-xs font-medium rounded hover:bg-slate-800 transition-colors">Cancel</button>
              ` : `
                <span class="text-xs text-slate-400 italic font-normal">Actions locked (Approved/Rejected)</span>
              `}
            </div>
          </div>
        `;
      }).join("");
    } catch (error) {
      console.error("Render execution fatal error:", error);
      if (container) container.innerHTML = `<p class="text-rose-500 text-center col-span-2 text-sm">Failed to sync database information.</p>`;
    }
  };

  // Helper visibility toggle routines
  const openModal = (title = "Crear Nueva Reserva") => {
    if (!modal || !form || !modalTitle) return;
    modalTitle.textContent = title;
    modal.classList.remove("hidden");
  };

  const closeModal = () => {
    if (!modal || !form) return;
    form.reset();
    document.querySelector("#reservationId").value = "";
    modal.classList.add("hidden");
  };

  // Event handlers bindings layout setups
  if (btnOpenModal) btnOpenModal.addEventListener("click", () => openModal("Crear Nueva Reserva"));
  if (btnCloseModal) btnCloseModal.addEventListener("click", closeModal);
  if (btnCancelModal) btnCancelModal.addEventListener("click", closeModal);

  // Form submission intercept validation pipeline
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const id = document.querySelector("#reservationId").value;
      const payload = {
        workspace: form.workspace.value,
        date: form.date.value,
        startHour: form.startHour.value,
        endHour: form.endHour.value,
        reason: form.reason.value,
        userId: user.id // Always preserve operational owner mapping identifiers
      };

      try {
        if (id) {
          // Fetch operational record to retain original statuses during modifications
          const currentReservations = user.role === "admin" ? await getReservations() : await getReservations(user.id);
          const current = currentReservations.find(r => r.id == id);
          
          await updateReservation(id, { 
            ...payload, 
            userId: current ? current.userId : user.id,
            status: current ? current.status : "pending" 
          });
          alert("Reservation successfully updated!");
        } else {
          await createReservation(payload);
          alert("Reservation successfully created as pending approval!");
        }
        closeModal();
        await renderReservations();
      } catch (error) {
        alert(error.message || "An unexpected error occurred processing the reservation.");
      }
    });
  }

  // Event delegation orchestration mapping pattern for grid operational actions
  if (container) {
    container.addEventListener("click", async (e) => {
      const target = e.target;
      const id = target.getAttribute("data-id");
      const action = target.getAttribute("data-action");
      if (!id || !action) return;

      // Extract current matching element parameters mapping bounds context definitions
      const currentReservations = user.role === "admin" ? await getReservations() : await getReservations(user.id);
      const targetRecord = currentReservations.find(r => r.id == id);
      if (!targetRecord) return;

      if (action === "delete") {
        if (confirm("Are you sure you want to cancel this reservation entry?")) {
          await deleteReservation(id);
          await renderReservations();
        }
      }

      if (action === "edit") {
        document.querySelector("#reservationId").value = targetRecord.id;
        form.workspace.value = targetRecord.workspace;
        form.date.value = targetRecord.date;
        form.startHour.value = targetRecord.startHour;
        form.endHour.value = targetRecord.endHour;
        form.reason.value = targetRecord.reason;
        openModal("Modificar Detalles de Reserva");
      }

      if (action === "approve" || action === "reject") {
        const newStatus = action === "approve" ? "approved" : "rejected";
        await updateReservation(id, {
          ...targetRecord,
          status: newStatus
        });
        await renderReservations();
      }
    });
  }

  // Initialization lifecycle startup execution paint call sequence
  await renderReservations();
};
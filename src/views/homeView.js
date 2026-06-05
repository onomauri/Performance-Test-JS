// FIX: Added explicit .js extensions required by Vite
import Sidebar from "@/components/Sidebar.js";
import { getSession } from "@/utils.js";
import { homeController } from "@/controllers/home.controller.js";

/**
 * Returns the HTML template for the Home/Dashboard view.
 * @returns {string} HTML Template.
 */
export default function homeView() {
  const user = getSession();

  // Defer execution until the string is mounted into the real DOM
  setTimeout(() => {
    homeController();
  });

  return `
    <div class="flex">
      ${Sidebar()}

      <main class="flex-1 p-6 bg-slate-100 min-h-screen">
        <div class="mb-6 flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold">Bienvenido, ${user?.name}</h1>
            <p class="text-slate-500 uppercase text-xs font-semibold tracking-wider mt-1">
              Role: ${user?.role}
            </p>
          </div>
          <button
            id="btnOpenModal"
            class="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-lg shadow transition-colors"
          >
            + Nueva Reserva
          </button>
        </div>

        <section class="bg-white p-5 rounded-lg shadow mb-6">
          <h2 class="font-bold text-xl mb-2">
            ${user?.role === "admin" ? "Panel de Control Administrativo" : "Panel de Colaborador"}
          </h2>
          <p class="text-slate-600 text-sm">
            ${
              user?.role === "admin"
                ? "Tienes acceso completo de administración: puedes aprobar, rechazar, editar o eliminar cualquier reserva del sistema."
                : "Aquí puedes gestionar y monitorear tus reservas personales. Recuerda que solo puedes editar o cancelar reservas en estado pendiente."
            }
          </p>
        </section>

        <section class="bg-white p-5 rounded-lg shadow">
          <div class="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
            <h2 class="font-bold text-xl text-slate-800">Listado de Reservas</h2>
            <span class="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium">
              ${user?.role === "admin" ? "Todas las dependencias" : "Tus solicitudes"}
            </span>
          </div>

          <div id="reservationsContainer" class="grid gap-4 md:grid-cols-2">
            <div class="w-full text-center py-8 col-span-2">
              <p class="text-slate-500 animate-pulse">Cargando reservas...</p>
            </div>
          </div>
        </section>
      </main>
    </div>

    <div 
      id="reservationModal" 
      class="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center hidden z-50 animate-fade-in"
    >
      <div class="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden transform transition-all m-4">
        <div class="bg-slate-800 text-white px-6 py-4 flex justify-between items-center">
          <h3 id="modalTitle" class="font-bold text-lg">Crear Nueva Reserva</h3>
          <button id="btnCloseModal" class="text-slate-400 hover:text-white text-xl font-bold">&times;</button>
        </div>
        
        <form id="reservationForm" class="p-6 space-y-4">
          <input type="hidden" id="reservationId" name="id" />

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Espacio de Trabajo</label>
            <select 
              id="workspace" 
              name="workspace" 
              required 
              class="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="">Seleccione un espacio...</option>
              <option value="Oficina Privada">Oficina Privada</option>
              <option value="Sala A">Sala de Reuniones A</option>
              <option value="Sala B">Sala de Reuniones B</option>
              <option value="Coworking">Espacio Coworking</option>
              <option value="Auditorio">Auditorio</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Fecha</label>
            <input 
              type="date" 
              id="date" 
              name="date" 
              required 
              class="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Hora Inicio</label>
              <input 
                type="time" 
                id="startHour" 
                name="startHour" 
                required 
                class="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Hora Fin</label>
              <input 
                type="time" 
                id="endHour" 
                name="endHour" 
                required 
                class="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Motivo / Descripción</label>
            <input 
              type="text" 
              id="reason" 
              name="reason" 
              required 
              placeholder="Ej. Sprint Planning o Reunión de equipo"
              class="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div class="flex justify-end space-x-3 pt-4 border-t border-slate-100">
            <button 
              type="button" 
              id="btnCancelModal" 
              class="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow transition-colors"
            >
              Guardar Reserva
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}
import axios from 'axios';

const API_URL = 'http://localhost:4000/api/v1/bookings';

// Creamos la configuración global que usaremos en todas las peticiones
const getConfig = () => {
  // Buscamos el token en localStorage por si acaso tu sistema usa ambos métodos (Headers y Cookies)
  let token = localStorage.getItem('token');
  if (!token) {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const userObj = JSON.parse(userStr);
        token = userObj.token || userObj.data?.token;
      } catch (error) {}
    }
  }

  return {
    headers: {
      Authorization: token ? `Bearer ${token}` : ''
    },
    // ¡ESTA ES LA LÍNEA MÁGICA QUE FALTABA!
    // Permite que el navegador envíe la cookie de sesión a tu backend
    withCredentials: true 
  };
};

// 1. Crear una nueva reserva
export const createBookingService = async (bookingData) => {
  // Obtenemos el token del localStorage
  const token = localStorage.getItem('token');

  try {
    const response = await axios.post(`${API_URL}/`, bookingData, {
      headers: {
        // Enviamos el token en el formato Bearer que espera tu middleware verifyAuth
        Authorization: token ? `Bearer ${token}` : '' 
      },
      withCredentials: true // Permite el envío de cookies si tu backend las usa
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Error al procesar la reserva" };
  }
};

// 2. Obtener las reservas del usuario
export const getUserBookingsService = async () => {
  try {
    const response = await axios.get(`${API_URL}/my-bookings`, getConfig());
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Error al obtener tus reservas" };
  }
};

// 3. Cancelar una reserva
export const cancelBookingService = async (bookingId) => {
  try {
    const response = await axios.patch(`${API_URL}/${bookingId}/cancel`, {}, getConfig());
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Error al cancelar la reserva" };
  }
};

// 4. Reactivar una reserva
export const reactivateBookingService = async (bookingId) => {
  try {
    const response = await axios.patch(`${API_URL}/${bookingId}/reactivate`, {}, getConfig());
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Error al reactivar la reserva" };
  }
};
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Wifi, Tv, Coffee, Wind, Star, ArrowLeft, CheckCircle } from 'lucide-react';

// Importamos el formulario y el servicio que ya creamos
import BookingForm from '../components/booking/BookingForm';
import { createBookingService } from '../services/booking.service';

const RoomDetail = () => {
  // Capturamos el ID de la habitación desde la URL
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // 1. Cargar los datos de la habitación específica
  useEffect(() => {
    const fetchRoom = async () => {
      try {
        // Asegúrate de que este endpoint exista en tu backend (GET /api/v1/rooms/:id)
        const res = await axios.get(`http://localhost:4000/api/v1/rooms/${id}`);
        if (res.data.ok) {
          // Adaptar "res.data.data" según cómo envíes la respuesta desde tu room.controller.js
          setRoom(res.data.data || res.data.room); 
        }
      } catch (err) {
        setError('No se pudo cargar la información de la habitación.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  // 2. Manejar el envío de la reserva
  const handleBookingSubmit = async (bookingData) => {
    try {
      // Llamamos al servicio que conecta con tu ruta POST /api/bookings
      const response = await createBookingService(bookingData);
      
      if (response.ok) {
        setBookingSuccess(true);
        // Esperamos 3 segundos y mandamos al usuario al home (o a "Mis Reservas" si ya la tienes)
        setTimeout(() => {
          navigate('/'); 
        }, 3000);
      }
    } catch (err) {
      // Si el backend responde con error (ej. fechas ocupadas), lo mostramos
      alert(err.message || "Hubo un error al procesar tu reserva");
    }
  };

  // Estados de carga y error
  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-[#C5A572] text-xl">Cargando detalles...</div>;
  if (error) return <div className="min-h-screen bg-black flex items-center justify-center text-red-500 text-xl">{error}</div>;
  if (!room) return <div className="min-h-screen bg-black flex items-center justify-center text-white text-xl">Habitación no encontrada</div>;

  const icons = [Wifi, Tv, Coffee, Wind];

  return (
    <div className="bg-black min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Botón de retroceso */}
        <Link to="/rooms" className="inline-flex items-center text-[#C5A572] hover:text-white transition-colors mb-8">
          <ArrowLeft className="h-5 w-5 mr-2" /> Volver a habitaciones
        </Link>

        {bookingSuccess ? (
          // Mensaje de éxito si la reserva se creó en MongoDB
          <div className="bg-zinc-900 border border-[#C5A572] rounded-2xl p-12 text-center shadow-[0_0_30px_rgba(197,165,114,0.2)]">
            <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-serif font-bold text-white mb-4">¡Reserva Confirmada!</h2>
            <p className="text-gray-400 mb-8 text-lg">Tu habitación ha sido reservada con éxito. Ya puedes preparar tus maletas.</p>
            <button 
              onClick={() => navigate('/')}
              className="px-8 py-3 bg-[#C5A572] text-black font-bold uppercase tracking-widest hover:bg-white transition-colors rounded-sm"
            >
              Volver al inicio
            </button>
          </div>
        ) : (
          // Vista principal de la habitación
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Columna Izquierda: Foto y Descripción */}
            <div className="lg:col-span-2 space-y-8">
              <div className="rounded-2xl overflow-hidden h-[400px] md:h-[500px] border border-white/10 relative">
                <img 
                  src={`http://localhost:4000/uploads/rooms/${room.image}`} 
                  alt={room.type} 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = "https://via.placeholder.com/800x500?text=Imagen+No+Disponible" }}
                />
              </div>

              <div className="bg-zinc-900 border border-white/5 rounded-2xl p-8">
                <div className="flex justify-between items-start mb-6">
                  <h1 className="text-4xl font-serif font-bold text-white">{room.type}</h1>
                  <div className="flex text-[#C5A572]">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                  </div>
                </div>
                
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  {room.description}
                </p>

                <h3 className="text-xl font-bold text-white mb-4">Servicios Incluidos</h3>
                <div className="flex flex-wrap gap-4">
                  {icons.map((Icon, idx) => (
                    <div key={idx} className="flex items-center bg-black border border-white/10 rounded-full px-4 py-2 text-gray-400">
                      <Icon className="h-5 w-5 mr-2 text-[#C5A572]" />
                      <span className="text-sm">Amenity {idx + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Columna Derecha: El formulario de reservas */}
            <div className="lg:col-span-1">
              <div className="sticky top-28">
                {/* Aquí inyectamos el componente que armamos al principio.
                  Le pasamos la "room" para que sepa el precio e ID, 
                  y le pasamos la función para ejecutar cuando haga submit.
                */}
                <BookingForm 
                  room={room} 
                  onSubmitBooking={handleBookingSubmit} 
                />
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default RoomDetail;
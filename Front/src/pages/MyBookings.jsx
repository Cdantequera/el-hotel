import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, CreditCard, CheckCircle, Clock, XCircle } from 'lucide-react';

// Asegúrate de que la ruta a tu servicio sea la correcta según tus carpetas
import { getUserBookingsService, cancelBookingService } from '../services/booking.service'; 

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const getToken = () => {
    let token = localStorage.getItem('token');
    if (token) return token;
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const userObj = JSON.parse(userStr);
        return userObj.token || null;
      } catch (e) { return null; }
    }
    return null;
  };

  useEffect(() => {
    const token = getToken();
    
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchBookings = async () => {
      try {
        const response = await getUserBookingsService();
        if (response.ok) {
          setBookings(response.bookings);
        }
      } catch (err) {
        setError('No pudimos cargar tus reservas. Intenta de nuevo más tarde.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [navigate]);

  const handleCancel = async (bookingId) => {
    if (window.confirm('¿Estás seguro de que deseas cancelar esta reserva?')) {
      try {
        const response = await cancelBookingService(bookingId);
        if (response.ok) {
          setBookings(bookings.map(b => 
            b._id === bookingId ? { ...b, status: 'cancelled' } : b
          ));
        }
      } catch (err) {
        alert(err.message || 'Error al cancelar la reserva');
      }
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed':
        return <span className="flex items-center text-green-500 bg-green-500/10 px-3 py-1 rounded-full text-xs uppercase tracking-wider font-bold"><CheckCircle className="w-4 h-4 mr-1" /> Confirmada</span>;
      case 'pending':
        return <span className="flex items-center text-yellow-500 bg-yellow-500/10 px-3 py-1 rounded-full text-xs uppercase tracking-wider font-bold"><Clock className="w-4 h-4 mr-1" /> Pendiente</span>;
      case 'cancelled':
        return <span className="flex items-center text-red-500 bg-red-500/10 px-3 py-1 rounded-full text-xs uppercase tracking-wider font-bold"><XCircle className="w-4 h-4 mr-1" /> Cancelada</span>;
      default:
        return <span className="text-gray-400 uppercase text-xs">{status}</span>;
    }
  };

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-[#C5A572] text-xl">Cargando tus reservas...</div>;

  return (
    <div className="bg-black min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-12">
          <h5 className="text-[#C5A572] font-bold uppercase tracking-[0.2em] mb-2">Panel Personal</h5>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">Mis Reservas</h1>
        </div>

        {error && <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-lg mb-8">{error}</div>}

        {bookings.length === 0 ? (
          <div className="text-center py-20 bg-zinc-900 border border-white/5 rounded-2xl">
            <Calendar className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-2xl text-white font-serif mb-2">Aún no tienes reservas</h3>
            <p className="text-gray-400 mb-6">Explora nuestras exclusivas habitaciones y planea tu próxima estadía.</p>
            <Link to="/rooms" className="inline-block px-8 py-3 bg-[#C5A572] text-black font-bold uppercase tracking-widest hover:bg-white transition-colors rounded-sm">
              Ver Habitaciones
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <div key={booking._id} className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden flex flex-col md:flex-row hover:border-[#C5A572]/30 transition-colors">
                <div className="w-full md:w-1/3 h-48 md:h-auto relative">
                  <img 
                    src={`http://localhost:4000/uploads/rooms/${booking.room?.image}`} 
                    alt={booking.room?.type || 'Habitación'} 
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = "https://via.placeholder.com/400x300?text=Imagen+No+Disponible" }}
                  />
                </div>
                <div className="p-6 md:p-8 w-full md:w-2/3 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-serif font-bold text-white">
                        {booking.room?.type || 'Habitación eliminada'}
                      </h3>
                      {getStatusBadge(booking.status)}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="bg-black/50 p-3 rounded-lg border border-white/5">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Check-in</p>
                        <p className="text-white font-medium">{formatDate(booking.checkIn)}</p>
                      </div>
                      <div className="bg-black/50 p-3 rounded-lg border border-white/5">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Check-out</p>
                        <p className="text-white font-medium">{formatDate(booking.checkOut)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/10 pt-4 mt-2">
                    <div className="flex items-center text-[#C5A572] mb-4 md:mb-0">
                      <CreditCard className="w-5 h-5 mr-2" />
                      <span className="text-sm uppercase tracking-wider">Total: </span>
                      <span className="text-2xl font-bold ml-2">${booking.totalPrice}</span>
                    </div>
                    {(booking.status === 'confirmed' || booking.status === 'pending') && (
                      <button 
                        onClick={() => handleCancel(booking._id)}
                        className="px-6 py-2 border border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white transition-colors rounded-sm uppercase tracking-widest text-xs font-bold"
                      >
                        Cancelar Reserva
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
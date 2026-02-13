import React from 'react';
import { Wifi, Tv, Coffee, Wind, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const RoomItem = ({ image, title, price, description, features }) => (
  <div className="group relative bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden hover:border-[#C5A572]/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(197,165,114,0.15)] flex flex-col md:flex-row h-auto md:h-[400px]">
    {/* Imagen */}
    <div className="w-full md:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500 z-10"></div>
        <img src={image} alt={title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
    </div>

    {/* Info */}
    <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
        <div>
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-3xl font-serif font-bold text-white">{title}</h3>
                <div className="flex text-[#C5A572]">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">{description}</p>
            
            {/* Features */}
            <div className="flex flex-wrap gap-4 mb-8">
                {features.map((Icon, idx) => (
                    <div key={idx} className="h-10 w-10 rounded-full bg-black border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-[#C5A572] group-hover:border-[#C5A572] transition-colors">
                        <Icon className="h-5 w-5" />
                    </div>
                ))}
            </div>
        </div>

        <div className="flex items-end justify-between border-t border-white/10 pt-6">
            <div>
                <p className="text-xs text-[#C5A572] uppercase tracking-widest">Precio por noche</p>
                <p className="text-3xl font-bold text-white">${price}</p>
            </div>
            <button className="px-8 py-3 bg-[#C5A572] text-black font-bold uppercase tracking-widest hover:bg-white transition-colors rounded-sm">
                Reservar
            </button>
        </div>
    </div>
  </div>
);

function Rooms() {
  return (
    <div className="bg-black min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
            <h5 className="text-[#C5A572] font-bold uppercase tracking-[0.2em] mb-2">Refugio Exclusivo</h5>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Nuestras Habitaciones</h1>
            <p className="text-gray-400 max-w-2xl mx-auto">Diseñadas meticulosamente para ofrecer el máximo confort y privacidad.</p>
        </div>

        <div className="space-y-12">
            <RoomItem 
                image="https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop"
                title="Royal Ocean Suite"
                price="850"
                description="Despierta con el sonido del océano en nuestra suite insignia. Cuenta con terraza privada, jacuzzi exterior y servicio de mayordomo 24/7."
                features={[Wifi, Tv, Coffee, Wind]}
            />
            <RoomItem 
                image="https://images.unsplash.com/photo-1590490360182-f33fb0d41543?q=80&w=2070&auto=format&fit=crop"
                title="Garden Oasis Villa"
                price="650"
                description="Un santuario rodeado de naturaleza tropical. Ideal para desconectar, con ducha de lluvia exterior y piscina privada de inmersión."
                features={[Wifi, Wind, Coffee]}
            />
            <RoomItem 
                image="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop"
                title="Panorama Penthouse"
                price="1,200"
                description="La joya de la corona. Ubicado en el último piso con vistas de 360 grados, techos de doble altura y acabados en mármol negro y oro."
                features={[Wifi, Tv, Coffee, Wind, Star]}
            />
        </div>
      </div>
    </div>
  );
}

export default Rooms;
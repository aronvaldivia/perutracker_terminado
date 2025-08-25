import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';

const VehiclesSection = () => {
  const [activeVehicle, setActiveVehicle] = useState(0);

  const vehicles = [
    {
      type: 'moto',
      image: 'https://mcusercontent.com/17635adc15e4488859eb5650d/images/c7da2f4b-8a82-2b39-e051-ee396ab17e16.png',
      buttonImage: 'https://mcusercontent.com/17635adc15e4488859eb5650d/images/a935f0a6-b857-e561-6cfb-9372a5c8b516.png',
      title: 'Motocicletas',
      description: 'Sistema GPS especializado para motocicletas con tecnología anti-robo avanzada. Incluye alertas de movimiento, seguimiento en tiempo real y función de pánico.'
    },
    {
      type: 'carro',
      image: 'https://mcusercontent.com/17635adc15e4488859eb5650d/images/fccb6b15-91a9-0e7d-55c4-ecf727c51460.png',
      buttonImage: 'https://mcusercontent.com/17635adc15e4488859eb5650d/images/6151997e-8e09-5ea0-a35e-07252812e098.png',
      title: 'Automóviles',
      description: 'Rastreo GPS completo para automóviles con funciones de geolocalización, historial de rutas, control de velocidad y notificaciones inteligentes.'
    },
    {
      type: 'camioneta',
      image: 'https://mcusercontent.com/17635adc15e4488859eb5650d/images/874d6f45-3912-7087-d76d-c0256ddd0175.png',
      buttonImage: 'https://mcusercontent.com/17635adc15e4488859eb5650d/images/05580367-1a5d-d88d-3f8a-29c4a5163424.png',
      title: 'Camionetas',
      description: 'Solución GPS robusta para camionetas y SUVs con monitoreo de combustible, control de temperatura y seguimiento de carga.'
    },
    {
      type: 'bus',
      image: 'https://mcusercontent.com/17635adc15e4488859eb5650d/images/b0e169e0-5ed5-2a46-b0f2-555a20051369.png', 
      buttonImage: 'https://mcusercontent.com/17635adc15e4488859eb5650d/images/a7d349e7-9583-43fa-d1ce-c927b632cda7.png',
      title: 'Autobuses',
      description: 'Sistema GPS para transporte público con control de pasajeros, rutas optimizadas, botón de pánico y monitoreo de conductor.'
    }
  ];

  const handleConsultarServicio = () => {
    const message = `Hola! Me interesa el servicio GPS para ${vehicles[activeVehicle].title.toLowerCase()}. ¿Podrían brindarme más información?`;
    const whatsappUrl = `https://wa.me/941872087?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="min-h-screen bg-gray-100 flex items-center py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          {/* Imagen */}
          <div className="order-2 lg:order-1">
            <img
              src={vehicles[activeVehicle].image}
              alt={vehicles[activeVehicle].title}
              className="w-full h-96 lg:h-[500px] object-fit rounded-2xl shadow-lg transition-all duration-500"
            />
          </div>

          {/* Contenido */}
          <div className="order-1 lg:order-2 lg:h-[500px] flex flex-col justify-between">
            {/* Botones de vehículos */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {vehicles.map((vehicle, index) => (
                <button
                  key={index}
                  onClick={() => setActiveVehicle(index)}
                  className={`aspect-square rounded-xl border-2 transition-all duration-300 overflow-hidden ${
                    activeVehicle === index
                      ? 'border-green-900 bg-white shadow-lg scale-105'
                      : 'border-gray-300 bg-white hover:border-green-900 hover:bg-green-50'
                  }`}
                >
                  <img
                    src={vehicle.buttonImage}
                    alt={vehicle.title}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>

            {/* Información del vehículo */}
            <div className="backdrop-blur-md bg-black/80 rounded-2xl border border-white/20 p-8 text-white flex-grow flex flex-col justify-between">
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-green-400">
                  {vehicles[activeVehicle].title}
                </h3>
                <p className="text-base lg:text-lg leading-relaxed text-gray-200 mb-6">
                  {vehicles[activeVehicle].description}
                </p>
              </div>
              
              <button
                onClick={handleConsultarServicio}
                className="bg-green-900 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center space-x-2 self-start"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Consultar Servicio</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VehiclesSection;
import { WhatsApp } from "./WhatsApp";
import logo from "../assets/logo-icono-blanco.png";

// eslint-disable-next-line react/prop-types
export const Map = ({ divRef }) => {
  return (
    <div
      className="px-4 mt-10 md:flex md:justify-center md:items-center md:w-full"
      id="location"
      ref={divRef}
    >
      <iframe
        title="Mapa"
        className="w-full min-h-[400px] rounded-xl md:max-w-[650px]"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.6656166968414!2d-99.1043538!3d19.253399500000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85ce033c6838ef39%3A0x6f0b4619bc723e18!2sDr.%20Alberto%20Ramirez%2C%20Dentista%20-%20Odont%C3%B3logo!5e0!3m2!1ses-419!2smx!4v1746827974100!5m2!1ses-419!2smx"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
<div className="container-map rounded-xl py-7 px-4 my-5 text-white text-center flex justify-center items-center flex-col bg-sky-900 md:shadow-[-19px_3px_22px_-11px] md:h-[600px] md:max-w-[500px] md:p-8">
  {/* Logo */}
  <img
  src={logo}
  alt="Logo Dental"
  className="h-24 w-auto mb-6 object-contain"
/>

        {/* Dirección */}
        <h3 className="font-semibold text-xl flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 12.414a4 4 0 00-5.657 0L2 18.172M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Dirección
        </h3>
        <p className="mb-6 font-semibold">
          C. Heliotropo #22<br />
          Xaltocan, Xochimilco, 16050 Ciudad de México, CDMX
        </p>

        {/* Horario */}
        <h4 className="font-semibold text-xl flex items-center gap-2 mt-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Horario
        </h4>
        <p className="font-semibold mb-4">Lunes a Domingo: 10 am - 8 pm</p>

        {/* Contáctanos */}
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 mt-6 mb-4 border-t border-white pt-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8-1.307 0-2.55-.244-3.667-.684L3 21l1.684-4.333C4.244 15.55 4 14.307 4 13c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          Contáctanos
        </h2> 
        <p className="font-semibold mb-4">5516207766</p>

        {/* Botón de WhatsApp */}
        <a
          className="mt-3 py-3 px-4 bg-white text-gray-800 font-semibold rounded-lg transition-all ease-in-out flex justify-center items-center hover:scale-95"
          href="https://api.whatsapp.com/send?phone=525516207766"
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsApp className="w-4 h-4 mr-2" /> Agenda tu cita
        </a>
      </div>
    </div>
  );
};

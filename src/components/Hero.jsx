import heroMov from "../assets/heroMov.webp";
import heroDes from "../assets/hero.webp";

// eslint-disable-next-line react/prop-types
export const Hero = ({ divRef }) => {
  return (
    <section
      className="w-full h-[calc(100svh-89px)] max-h-[900px] flex justify-center items-center flex-col relative"
      id="home"
      ref={divRef}
    >
      {/* Imagen para móvil */}
      <img
        src={heroMov}
        alt="Foto de sonrisa perfecta (móvil)"
        className="w-full h-full object-cover md:hidden"
        loading="eager"
        width="900"
        height="1600"
      />

      {/* Imagen para escritorio */}
      <img
        src={heroDes}
        alt="Foto de sonrisa perfecta (escritorio)"
        className="w-full h-full object-cover object-center hidden md:block"
        loading="lazy"
        width="2000"
        height="1333"
      />

      <div className="absolute bottom-5 bg-cyan-200/20 backdrop-blur-xl p-5 rounded-xl">
        <h1 className="font-bold text-4xl text-center text-gray-900">
          David Alberto González Ramirez
        </h1>
        <p className="font-semibold text-xl text-center text-gray-900">
          Cuidamos tu sonrisa
        </p>
      </div>
    </section>
  );
};

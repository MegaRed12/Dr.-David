import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import implanteImg from '../assets/implante.png'
import funcionImg from '../assets/dentadura.png'
import esteticaImg from '../assets/sonrisa.png'
import comodidadImg from '../assets/mujer.png'
import noinvasivoImg from '../assets/implanteicon.png'
import antesImg from '../assets/radiografia.webp'
import huesoImg from '../assets/regeneracion-osea.webp'

export const Services = ({ divRef }) => {
  useEffect(() => {
    AOS.init({ duration: 1000, offset: 0 })
  }, [])

  return (
    <section
      className='w-full flex justify-center items-center mt-6 bg-gray-100 py-12'
      id='services'
      ref={divRef}
    >
      <div className='w-full px-4 flex justify-center items-center flex-col max-w-7xl'>
        {/* Título principal */}
        <div className='title w-full flex justify-center items-center gap-4 mb-10'>
          <hr className='w-full border-2 border-primary rounded-lg max-w-96' />
          <h2 className='text-nowrap text-2xl font-bold text-primary uppercase lg:text-4xl'>
            Implantes Dentales
          </h2>
          <hr className='w-full border-2 border-primary rounded-lg max-w-96' />
        </div>

        {/* Sección descriptiva */}
        <div className='flex flex-col md:flex-row items-center justify-between gap-10'>
          <div
            className='md:w-1/2 text-gray-700 text-justify leading-relaxed'
            data-aos='fade-right'
          >
            <p className='text-lg font-semibold mb-4 text-primary'>
              ¿Has perdido un diente y quieres recuperar tu sonrisa?
            </p>
            <p className='mb-4'>
              Los implantes dentales son la mejor solución para recuperar tu confianza. Se trata de
              piezas de titanio colocadas en el hueso maxilar que actúan como raíces artificiales.
              Sobre ellas se colocan coronas que lucen y funcionan como dientes naturales.
            </p>
            <p className='mb-4'>
              Ya sea que necesites reemplazar un solo diente o toda una arcada, los implantes
              ofrecen una alternativa duradera, estética y funcional. Son cómodos, seguros y te
              permiten volver a sonreír con libertad.
            </p>
            <p>
              El procedimiento es mínimamente invasivo, y gracias al titanio biocompatible, el
              implante se fusiona con tu hueso mediante un proceso llamado osteointegración.
            </p>
          </div>

          <div className='md:w-1/2' data-aos='fade-left'>
            <img
              src={implanteImg}
              alt='Ilustración de implante dental'
              className='rounded-lg shadow-lg'
            />
          </div>
        </div>

        {/* Ventajas de los Implantes */}
        <div className='w-full bg-white py-16 px-4 flex flex-col items-center mt-20 rounded-lg shadow-inner'>
          <h3
            className='text-2xl lg:text-4xl font-bold text-bg-blue-400 text-white px-6 py-2 rounded'
            data-aos='fade-up'
          >
            VENTAJAS DE LOS IMPLANTES
          </h3>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 w-full max-w-5xl'>
            {/* Función */}
            <div
              className='bg-white p-6 rounded shadow-lg self-end hover:shadow-xl transition duration-300 text-center'
              data-aos='fade-right'
            >
              <img
                src={funcionImg}
                alt='Función'
                className='mx-auto mb-4 w-24 h-auto filter brightness-0'
              />
              <h4 className='text-2xl font-bold text-primary'>Función</h4>
              <p className='mt-2 text-gray-700'>
                Recupera la función masticatoria, evitando los problemas digestivos y de nutrición
                que se producen por la falta de dientes.
              </p>
            </div>

            {/* Estética */}
            <div
              className='bg-white p-6 rounded shadow-lg hover:shadow-xl transition duration-300 text-center'
              data-aos='fade-left'
            >
              <img
                src={esteticaImg}
                alt='Estética'
                className='mx-auto mb-4 w-20 h-auto filter brightness-0'
              />
              <h4 className='text-2xl font-bold text-primary'>Estética</h4>
              <p className='mt-2 text-gray-700'>
                Tu boca lucirá de nuevo con unos dientes de aspecto natural, sin huecos vacíos,
                ganchos de metal o manchas que diferencien el color.
              </p>
            </div>

            {/* Comodidad */}
            <div
              className='bg-white p-6 rounded shadow-lg hover:shadow-xl transition duration-300 text-center'
              data-aos='fade-right'
            >
              <img
                src={comodidadImg}
                alt='Comodidad'
                className='mx-auto mb-4 w-20 h-auto filter brightness-0'
              />
              <h4 className='text-2xl font-bold text-primary'>Comodidad</h4>
              <p className='mt-2 text-gray-700'>
                Proporcionan una fijación firme con la que te sentirás seguro, sin preocuparte por
                prótesis que se mueven.
              </p>
            </div>
            {/* No Invasivo */}
            <div
              className='bg-white p-6 rounded shadow-lg hover:shadow-xl transition duration-300 text-center'
              data-aos='fade-left'
            >
              <img
                src={noinvasivoImg}
                alt='No Invasivo'
                className='mx-auto mb-4 w-20 h-20 filter brightness-0'
              />
              <h4 className='text-2xl font-bold text-primary'>No Invasivo</h4>
              <p className='mt-2 text-gray-700'>
                Colocamos dientes fijos sin afectar los dientes contiguos, conservando su
                integridad.
              </p>
            </div>
          </div>
        </div>
        {/* Sección WhatsApp */}
        <div className='w-full bg-blue-500 text-white rounded-2xl shadow-xl mt-20 p-10 flex flex-col items-center text-center'>
          <p className='uppercase text-sm tracking-wide mb-2'>Implantes Dentales</p>

          <h2 className='text-3xl md:text-5xl font-extrabold leading-snug'>
            Agenda tu cita
            <br className='hidden md:block' />
            <span className='block mt-2'>hoy mismo</span>
          </h2>

          <a
            href='https://api.whatsapp.com/send?phone=525516207766'
            target='_blank'
            rel='noopener noreferrer'
            className='mt-6 inline-flex items-center bg-cyan-400 hover:bg-cyan-300 text-white font-bold text-xl px-8 py-4 rounded-full shadow-md transition duration-300'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width={24}
              height={24}
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth={2}
              strokeLinecap='round'
              strokeLinejoin='round'
              className='icon icon-tabler icons-tabler-outline icon-tabler-brand-whatsapp mr-2'
            >
              <path stroke='none' d='M0 0h24v24H0z' fill='none' />
              <path d='M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9' />
              <path d='M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1' />
            </svg>
            Agendar por WhatsApp
          </a>
        </div>

        {/* NUEVA SECCIÓN: Antes de colocarte un implante */}
        <div className='w-full flex flex-col md:flex-row items-center gap-10 mt-20 bg-white p-8 rounded-lg shadow-md'>
          <div className='md:w-1/2' data-aos='fade-right'>
            <img
              src={antesImg}
              alt='Radiografía dental'
              className='rounded-lg shadow-lg max-h-[400px] object-contain mx-auto'
            />
          </div>
          <div
            className='md:w-1/2 text-gray-700 text-justify leading-relaxed text-lg'
            data-aos='fade-left'
          >
            <h3 className='text-2xl font-bold text-primary mb-4'>ANTES DE COLOCARTE UN IMPLANTE</h3>
            <p>
              Necesitamos realizarte una exploración previa y un estudio radiográfico para conocer
              las características de tu hueso y determinar si eres candidato al tratamiento de
              implantes. Así establecemos el procedimiento implantológico a seguir.
            </p>
          </div>
        </div>

        {/* NUEVA SECCIÓN: ¿Qué pasa si no hay suficiente hueso? */}
        <div className='w-full flex flex-col md:flex-row-reverse items-center gap-10 mt-16 bg-white p-8 rounded-lg shadow-md'>
          <div className='md:w-1/2' data-aos='fade-left'>
            <img
              src={huesoImg}
              alt='Regeneración ósea'
              className='rounded-lg shadow-lg max-h-[400px] object-contain mx-auto'
            />
          </div>
          <div
            className='md:w-1/2 text-gray-700 text-justify leading-relaxed text-lg'
            data-aos='fade-right'
          >
            <h3 className='text-2xl font-bold text-primary mb-4'>
              ¿QUÉ PASA SI NO HAY SUFICIENTE HUESO?
            </h3>
            <p>
              En los casos en los que no haya hueso suficiente o éste no tenga la calidad deseada,
              podemos solucionarlo mediante técnicas de regeneración ósea, como injertos óseos y de
              encía.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

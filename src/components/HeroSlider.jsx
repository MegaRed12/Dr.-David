import { Splide, SplideSlide } from '@splidejs/react-splide'
import '@splidejs/react-splide/css'
// Imagen escritorio
import heroDes from '../assets/banner-hero.webp'
// Imagen móvil
import heroMov from '../assets/hero-mov.webp'


export const HeroSlider = ({ divRef }) => {
  const optionsSliderReviews = {
    type: 'fade',
    rewind: true,
    arrows: true,
    pagination: false,
    autoplay: true,
    interval: 3000,
    pauseOnHover: false,
    pauseOnFocus: false,
  }

  return (
    <div className='relative'>
      <Splide aria-labelledby='Slider Reviews' options={optionsSliderReviews}>
        {/* Slide 1 */}
        <SplideSlide className='flex justify-center items-center review'>
          <section
            className='w-full flex justify-center items-center flex-col relative'
            id='home'
            ref={divRef}
          >
            {/* Imagen para móvil */}
            <img
              src={heroMov}
              alt='Foto de sonrisa perfecta (móvil)'
              className='w-full h-full object-cover md:hidden'
              loading='eager'
              width='900'
              height='1600'
            />

            {/* Imagen para escritorio */}
            <img
              src={heroDes}
              alt='Foto de sonrisa perfecta (escritorio)'
              className='w-full h-full object-cover object-center hidden md:block'
              loading='lazy'
              width='2000'
              height='1333'
            />
          </section>
        </SplideSlide>
      </Splide>
      <div className='flex justify-center'>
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
    </div>
  )
}

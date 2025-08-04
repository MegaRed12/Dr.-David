import { CardAbout } from './CardAbout'

import David from '../assets/doctor-biografia.webp'

export const AboutDoctors = () => {
  return (
    <section className='w-full flex justify-center items-center flex-col' id='doctor'>
      <div className='w-full grid grid-cols-1 gap-8 place-content-center max-w-7xl px-4 mb-10'>
        <CardAbout
          name='Dr. David Alberto González Ramirez'
          imgSrc={David}
          imgAlt='Foto de perfil del David Alberto González Ramirez'
          reverse
        >
          <li>Cuento con más de 7 años de experiencia en la odontología.</li>
          <li>Mi trabajo me respalda, como tambien mis pacientes satisfechos.</li>
          <li>Cuento con equipo y material de primer nivel para antenderte.</li>
          <li>Mi compromiso es devolverte la seguridad al sonreir.</li>
        </CardAbout>
      </div>
    </section>
  )
}

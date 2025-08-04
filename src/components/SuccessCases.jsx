import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import antes1 from '../assets/antes-1.jpg';
import despues1 from '../assets/despues-1.jpg';
import antes2 from '../assets/antes-2.jpg';
import despues2 from '../assets/despues-2.jpg';

export const SuccessCases = () => {
  const casos = [
    {
      id: 1,
      before: antes1,
      after: despues1,
      description: 'Paciente con pérdida dental completa. Se colocaron implantes superiores e inferiores con excelente resultado estético y funcional.',
    },
    {
      id: 2,
      before: antes2,
      after: despues2,
      description: 'Implante individual para reemplazar una pieza ausente. Resultado natural y mejora en la mordida.',
    },
  ];

  return (
    <section className="w-full px-4 py-12 bg-gray-50 flex flex-col items-center">
      <h2 className="text-3xl font-bold text-primary mb-6">Casos de Éxito</h2>
      <p className="text-center max-w-2xl text-gray-700 mb-10">
        Mira cómo nuestros pacientes han transformado su sonrisa gracias a los implantes dentales. Resultados visibles y sonrisas felices.
      </p>

      <div className="grid gap-12 md:grid-cols-2 max-w-7xl w-full">
        {casos.map((caso) => (
          <div key={caso.id} className="flex flex-col items-center">
            <div className="w-full max-w-md shadow-lg rounded-md overflow-hidden">
              <ReactCompareSlider
                itemOne={<ReactCompareSliderImage src={caso.before} alt="Antes" />}
                itemTwo={<ReactCompareSliderImage src={caso.after} alt="Después" />}
                style={{ width: '100%', height: 'auto' }}
                position={50} // Posición inicial del deslizador (0-100)
                transition="0.5s ease-in-out"
              />
            </div>
            <p className="mt-4 text-gray-600 text-center px-4">{caso.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

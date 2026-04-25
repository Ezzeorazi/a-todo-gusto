import { MapPin, Navigation } from 'lucide-react'
import Reveal from './Reveal'

const MAPS_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50000!2d-60.2754!3d-38.3759!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9596e7b21d5e8191%3A0xb6e42d05e0b53b5e!2sTres%20Arroyos%2C%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1700000000000!5m2!1ses!2sar'

const MAPS_URL = 'https://maps.google.com/?q=Tres+Arroyos,+Buenos+Aires,+Argentina'

export default function Location() {
  return (
    <section id="ubicacion" className="py-24 px-4 bg-brand-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Reveal direction="left">
            <p className="text-brand-primary text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Encontranos
            </p>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <h2 className="font-[Playfair_Display] text-4xl md:text-5xl font-bold text-brand-dark mb-4">
              Dónde estamos
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <div className="flex items-center justify-center gap-2 text-stone-500 text-base">
              <MapPin size={18} className="text-brand-primary" />
              <span>Tres Arroyos, Buenos Aires, Argentina</span>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <Reveal direction="left" delay={0.1} className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
              <h3 className="font-[Playfair_Display] text-xl font-bold text-brand-dark mb-4">
                A Todo Gusto
              </h3>
              <div className="space-y-3 text-sm text-stone-600">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-brand-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-brand-dark">Dirección</p>
                    <p>Tres Arroyos, Prov. de Buenos Aires</p>
                    <p className="text-stone-400 text-xs mt-1">
                      Domicilio exacto por WhatsApp
                    </p>
                  </div>
                </div>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 bg-brand-primary hover:bg-[#a83712] text-white font-medium px-5 py-2.5 rounded-full text-sm transition-colors duration-200 w-full justify-center"
              >
                <Navigation size={16} />
                Cómo llegar
              </a>
            </div>

            <div className="bg-brand-dark rounded-2xl p-6 text-white">
              <p className="text-brand-secondary text-xs font-semibold tracking-widest uppercase mb-2">
                Entrega a domicilio
              </p>
              <p className="text-white/80 text-sm leading-relaxed">
                Hacemos envíos dentro de Tres Arroyos. Consultanos disponibilidad y
                costo por WhatsApp.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15} className="lg:col-span-2 rounded-2xl overflow-hidden shadow-sm border border-stone-100 h-80 lg:h-96">
            <iframe
              title="Ubicación A Todo Gusto - Tres Arroyos"
              src={MAPS_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

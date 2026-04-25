import { MessageCircle, Clock } from 'lucide-react'
import InstagramIcon from './InstagramIcon'
import Reveal from './Reveal'

const WHATSAPP_NUMBER = '542983664614'
const INSTAGRAM_URL = 'https://www.instagram.com/atodo.gusto.ta/'

const hours = [
  { day: 'Lunes a Viernes', time: '9:00 — 20:00' },
  { day: 'Sábados', time: '9:00 — 15:00' },
  { day: 'Domingos', time: 'Cerrado' },
]

export default function Contact() {
  return (
    <section id="contacto" className="py-24 px-4 bg-brand-dark">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <Reveal direction="left">
            <p className="text-brand-secondary text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Estamos para vos
            </p>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <h2 className="font-[Playfair_Display] text-4xl md:text-5xl font-bold text-white mb-4">
              Hacé tu Pedido
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <p className="text-white/60 max-w-lg mx-auto text-base">
              Escribinos por WhatsApp o Instagram y te respondemos a la brevedad.
              Pedidos para llevar, por encargo y eventos.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Reveal direction="left" delay={0.1}>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola!%20Quiero%20hacer%20un%20pedido%20%F0%9F%98%8A`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-4 text-center transition-colors duration-200 group h-full"
            >
              <div className="w-14 h-14 bg-green-500/20 rounded-full flex items-center justify-center group-hover:bg-green-500/30 transition-colors">
                <MessageCircle size={28} className="text-green-400" />
              </div>
              <div>
                <p className="text-white font-semibold text-base mb-1">WhatsApp</p>
                <p className="text-white/50 text-sm">Pedidos y consultas rápidas</p>
              </div>
              <span className="text-green-400 text-sm font-medium">Escribir →</span>
            </a>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-4 text-center transition-colors duration-200 group h-full"
            >
              <div className="w-14 h-14 bg-pink-500/20 rounded-full flex items-center justify-center group-hover:bg-pink-500/30 transition-colors">
                <InstagramIcon size={28} className="text-pink-400" />
              </div>
              <div>
                <p className="text-white font-semibold text-base mb-1">Instagram</p>
                <p className="text-white/50 text-sm">@atodo.gusto.ta</p>
              </div>
              <span className="text-pink-400 text-sm font-medium">Seguir →</span>
            </a>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-4 text-center h-full">
              <div className="w-14 h-14 bg-brand-secondary/20 rounded-full flex items-center justify-center">
                <Clock size={28} className="text-brand-secondary" />
              </div>
              <div className="w-full">
                <p className="text-white font-semibold text-base mb-3">Horarios</p>
                <ul className="space-y-2">
                  {hours.map((h) => (
                    <li key={h.day} className="flex justify-between text-sm">
                      <span className="text-white/50">{h.day}</span>
                      <span className={h.time === 'Cerrado' ? 'text-red-400' : 'text-white'}>
                        {h.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal direction="up" delay={0.15}>
          <div className="text-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola!%20Quiero%20hacer%20un%20pedido%20%F0%9F%98%8A`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-brand-primary hover:bg-[#a83712] text-white font-semibold px-10 py-4 rounded-full transition-colors duration-200 text-lg"
            >
              <MessageCircle size={22} />
              Pedir por WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

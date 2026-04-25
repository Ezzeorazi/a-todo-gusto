import { MessageCircle, Heart } from 'lucide-react'
import InstagramIcon from './InstagramIcon'
import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-white/10 py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <Reveal direction="left">
          <div className="text-center md:text-left">
            <p className="font-[Playfair_Display] text-xl font-bold text-brand-secondary">
              A Todo Gusto
            </p>
            <p className="text-white/40 text-sm mt-1">
              Tres Arroyos, Buenos Aires · Argentina
            </p>
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.1}>
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/atodo.gusto.ta/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-pink-400 hover:border-pink-400 transition-colors duration-200"
              aria-label="Instagram"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href="https://wa.me/542983664614"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-green-400 hover:border-green-400 transition-colors duration-200"
              aria-label="WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </Reveal>

        <Reveal direction="right">
          <p className="text-white/30 text-xs flex items-center gap-1">
            Hecho con <Heart size={12} className="text-brand-primary" fill="#c8451a" /> en Tres Arroyos
          </p>
        </Reveal>
      </div>
    </footer>
  )
}

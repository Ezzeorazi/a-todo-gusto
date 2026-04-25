import { ExternalLink } from 'lucide-react'
import InstagramIcon from './InstagramIcon'
import Reveal from './Reveal'

const INSTAGRAM_USER = 'atodo.gusto.ta'
const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USER}/`

const placeholders = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  emoji: ['🥟', '🍖', '🥧', '🍲', '🎂', '🥗', '🍗', '🥘', '🍰'][i],
  label: ['Empanadas caseras', 'Milanesas', 'Tarta', 'Locro', 'Torta', 'Ensalada', 'Pollo', 'Cazuela', 'Postre'][i],
}))

// 3 columnas × 3 filas: col 0 desde izquierda, col 1 desde abajo, col 2 desde derecha
const cellDirection = (i) => {
  const col = i % 3
  if (col === 0) return 'left'
  if (col === 2) return 'right'
  return 'up'
}

export default function InstagramGallery() {
  return (
    <section id="galeria" className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Reveal direction="left">
            <p className="text-brand-primary text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Seguinos
            </p>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <h2 className="font-[Playfair_Display] text-4xl md:text-5xl font-bold text-brand-dark mb-4">
              Galería de Instagram
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-brand-primary font-medium hover:underline text-base"
            >
              <InstagramIcon size={18} />
              @{INSTAGRAM_USER}
              <ExternalLink size={14} />
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-3 gap-1 sm:gap-2 md:gap-3">
          {placeholders.map((item, i) => (
            <Reveal key={item.id} direction={cellDirection(i)} delay={i * 0.06}>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square bg-linear-to-br from-[#3d1a00] to-brand-dark rounded-lg overflow-hidden flex items-center justify-center cursor-pointer"
              >
                <span className="text-5xl sm:text-6xl select-none">{item.emoji}</span>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-200 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center gap-1">
                    <InstagramIcon size={24} className="text-white" />
                    <span className="text-white text-xs font-medium text-center px-2">
                      {item.label}
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal direction="up" delay={0.2}>
          <div className="text-center mt-10">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-linear-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-semibold px-8 py-3 rounded-full hover:opacity-90 transition-opacity duration-200 text-base"
            >
              <InstagramIcon size={20} />
              Ver todas las publicaciones
            </a>
          </div>
          <p className="text-center text-stone-400 text-xs mt-6">
            Las imágenes se actualizan automáticamente desde Instagram. Si ves placeholders,{' '}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="underline">
              visitá el perfil directo
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  )
}

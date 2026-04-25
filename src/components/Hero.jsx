import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/a-todo-gusto-alimentos.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <motion.p
          className="text-brand-secondary text-sm md:text-base font-medium tracking-[0.25em] uppercase mb-4"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          Tres Arroyos · Buenos Aires
        </motion.p>

        <motion.h1
          className="font-[Playfair_Display] text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          A Todo Gusto
        </motion.h1>

        <motion.p
          className="text-white/80 text-lg md:text-xl font-light max-w-xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          Sabores caseros con todo el amor. Comida rica, hecha con ingredientes
          frescos y el corazón puesto en cada plato.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <a
            href="#menu"
            className="bg-brand-primary hover:bg-[#a83712] text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200 text-base"
          >
            Ver el menú
          </a>
          <a
            href="#contacto"
            className="border border-brand-secondary text-brand-secondary hover:bg-brand-secondary hover:text-brand-dark font-semibold px-8 py-3 rounded-full transition-all duration-200 text-base"
          >
            Hacer un pedido
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.3 }}
      >
        <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-linear-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  )
}

import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

// Official PS5 cover art from the PlayStation Store, stored in public/games (600x900).
// GTA VI isn't in this grid: it has its own banner above it.
const games = [
  { id: 1, title: "UNCHARTED 4: A THIEF'S END", genre: 'ACTION / ADVENTURE', img: '/games/uncharted-4.jpg' },
  { id: 2, title: 'GOD OF WAR RAGNAROK', genre: 'ACTION RPG', img: '/games/god-of-war-ragnarok.jpg' },
  { id: 3, title: 'EA SPORTS FC 26', genre: 'SPORTS', img: '/games/fc-26.jpg' },
  { id: 4, title: 'EA SPORTS F1 25', genre: 'RACING / SPORTS', img: '/games/f1-25.jpg' },
  { id: 5, title: "MARVEL'S SPIDER-MAN 2", genre: 'ACTION / ADVENTURE', img: '/games/spider-man-2.jpg' },
  { id: 6, title: 'GHOST OF TSUSHIMA', genre: 'HACK & SLASH', img: '/games/ghost-of-tsushima.jpg' },
  { id: 7, title: "ASSASSIN'S CREED VALHALLA", genre: 'ACTION RPG', img: '/games/ac-valhalla.jpg' },
  { id: 8, title: 'WWE 2K26', genre: 'SPORTS / WRESTLING', img: '/games/wwe-2k26.jpg' },
  { id: 9, title: 'IT TAKES TWO', genre: 'CO-OP PLATFORMER', img: '/games/it-takes-two.jpg' },
];

export default function GameLibrary({ onBook }) {
  return (
    <section id="game-library" className="py-20 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* GTA VI banner */}
        <motion.div
          id="gta-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mb-20 bg-background border border-border overflow-hidden scroll-mt-28 md:min-h-[460px] flex flex-col md:justify-center hover:border-accent transition-colors duration-300"
        >
          <img
            src="/games/gta-6-art.jpg"
            alt="Grand Theft Auto VI key art showing Jason and Lucia in Vice City"
            width="1600"
            height="900"
            loading="lazy"
            decoding="async"
            className="w-full aspect-video object-cover md:absolute md:inset-0 md:h-full md:aspect-auto md:object-[75%_center]"
          />
          <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-background via-background/85 to-transparent" />

          <div className="relative z-10 p-8 md:p-12 lg:p-16 md:max-w-xl">
            <div className="inline-block px-3 py-1 mb-6 text-xs font-bold tracking-wider text-accent bg-accent/10 rounded border border-accent/20">
              NEW RELEASE · AVAILABLE NOW
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-[1.1] uppercase">
              GTA VI is here.
            </h2>
            <p className="text-lg text-muted mb-8">
              Grand Theft Auto VI comes ready to play on every PS5 rental at no extra cost, with two DualSense controllers in the box.
            </p>
            <button
              onClick={onBook}
              className="group flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white px-8 py-4 font-semibold transition-all w-full sm:w-auto"
            >
              BOOK GTA VI NOW
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
        
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="text-xs font-bold text-muted tracking-[0.2em] mb-4">THE CATALOG</p>
            <h2 className="text-3xl font-bold uppercase tracking-tight">Game Library</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {games.map((game, idx) => (
            <motion.div 
              key={game.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className={`relative aspect-[3/4] rounded-sm mb-4 bg-muted/10 border border-border flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-accent group-hover:shadow-lg group-hover:shadow-accent/20`}>
                {game.img ? (
                  <img src={game.img} alt={`${game.title} PS5 game cover`} width="600" height="900" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                ) : (
                  <span className="text-xs text-muted/50 font-medium tracking-widest uppercase px-4 text-center">
                    Cover Placeholder
                  </span>
                )}
              </div>
              <h3 className="text-sm font-bold tracking-wider leading-tight mb-1 line-clamp-2">{game.title}</h3>
              <p className="text-[10px] text-muted tracking-widest uppercase truncate">{game.genre}</p>
            </motion.div>
          ))}
          
          <motion.a 
            href="https://www.playstation.com/en-in/ps-plus/games/"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: games.length * 0.1 }}
            className="group cursor-pointer block"
          >
            <div className={`relative aspect-[3/4] rounded-sm mb-4 bg-muted/10 border border-border flex flex-col items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-accent group-hover:shadow-lg group-hover:shadow-accent/20`}>
               {/* Background Image for 450+ Games using stylish controller photo */}
               <img src="https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=600" alt="PS Plus Games" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300 mix-blend-luminosity" />
               <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
               
               <div className="relative z-10 flex flex-col items-center justify-end h-full pb-8">
                 <span className="text-4xl font-bold text-white group-hover:text-accent transition-colors drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">450+</span>
                 <span className="text-sm text-white mt-1 tracking-widest font-bold group-hover:text-accent transition-colors drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">GAMES</span>
               </div>
            </div>
            <h3 className="text-sm font-bold tracking-wider leading-tight mb-1 text-accent flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              EXPLORE LIBRARY <ArrowUpRight className="w-3 h-3" />
            </h3>
          </motion.a>

        </div>

      </div>
    </section>
  );
}

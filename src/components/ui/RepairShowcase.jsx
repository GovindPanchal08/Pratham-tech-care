import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import workshop from '../../assets/repair/workshop.webp';
import screen from '../../assets/repair/screen.webp';
import fan from '../../assets/repair/fan.webp';
import upgrade from '../../assets/repair/upgrade.webp';

const PHOTOS = [
  {
    id: 'repair',
    tab: 'Repair',
    title: 'Laptop & PC repair',
    src: workshop,
    position: 'object-right',
  },
  {
    id: 'screen',
    tab: 'Screen',
    title: 'Screen replacement',
    src: screen,
    position: 'object-center',
  },
  {
    id: 'cooling',
    tab: 'Cooling',
    title: 'Overheating & fan service',
    src: fan,
    position: 'object-center',
  },
  {
    id: 'upgrade',
    tab: 'Upgrade',
    title: 'SSD & RAM upgrades',
    src: upgrade,
    position: 'object-center',
  },
];

export default function RepairShowcase() {
  const [active, setActive] = useState(PHOTOS[0]);

  return (
    <section className="container-xl py-10 sm:py-14 lg:py-16 overflow-x-hidden">
      <div className="bg-accent text-white relative rounded-2xl sm:rounded-3xl overflow-hidden lg:overflow-visible">
        {/* decorative circles — clipped inside rounded card */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden rounded-2xl sm:rounded-3xl pointer-events-none"
        >
          <div className="absolute -top-10 -left-10 w-40 h-40 sm:w-64 sm:h-64 rounded-full bg-white/5" />
          <div className="absolute -bottom-14 -right-8 w-52 h-52 sm:w-80 sm:h-80 rounded-full bg-white/5" />
          <div className="absolute top-6 right-20 w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-white/5" />
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-2">
          <div className="self-center p-6 sm:p-10 lg:p-16 text-center lg:text-left">
            <h2 className="font-headings text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Laptop repair, <em className="font-serif font-normal">done with care</em>
            </h2>
            <p className="mt-3 sm:mt-4 max-w-md mx-auto lg:mx-0 text-sm sm:text-base text-white/80 leading-relaxed">
              Dead laptop, broken screen, overheating or slow performance? Get repairs and upgrades
              from Pratham Techcare.
            </p>
            <Link
              to="/it-infrastructure/laptop-repair"
              className="inline-flex items-center justify-center gap-2 mt-6 sm:mt-8 w-full sm:w-auto px-6 py-3 bg-white text-accent font-semibold text-sm rounded-full hover:bg-white/90 transition-colors duration-150"
            >
              View repair services
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          </div>

          <div className="relative flex items-end justify-center px-4 sm:px-6 pt-2 sm:pt-4 lg:pt-0">
            {/* Phone: rises above the card on desktop and is cut off at the bottom */}
            <div className="relative h-[400px] sm:h-[440px] lg:h-[460px] w-full max-w-[270px] sm:max-w-[290px] overflow-hidden rounded-t-[2.25rem] sm:rounded-t-[2.75rem] border-t-[8px] border-x-[8px] sm:border-t-[10px] sm:border-x-[10px] border-b-0 border-neutral-900 bg-bg text-text-primary shadow-2xl lg:-mt-10">
              <div className="mx-auto mt-2 h-4 sm:h-5 w-20 sm:w-24 rounded-full bg-neutral-900" />

              <div className="p-3.5 sm:p-4">
                <p className="text-[11px] sm:text-xs text-text-secondary">Pratham Techcare</p>
                <p className="font-headings text-base sm:text-lg font-bold text-text-primary">
                  Repair services
                </p>

                <div className="mt-2.5 sm:mt-3 flex flex-wrap sm:flex-nowrap justify-between gap-1">
                  {PHOTOS.map((photo) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setActive(photo)}
                      aria-pressed={active.id === photo.id}
                      className={`rounded-full px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-medium transition-colors duration-150 ${
                        active.id === photo.id
                          ? 'bg-accent text-white'
                          : 'bg-bg-subtle text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      {photo.tab}
                    </button>
                  ))}
                </div>

                <figure className="relative mt-3 overflow-hidden rounded-xl sm:rounded-2xl">
                  <img
                    src={active.src}
                    alt={active.title}
                    className={`h-32 sm:h-36 lg:h-40 w-full object-cover ${active.position}`}
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2.5 sm:p-3 pt-7 sm:pt-8 text-xs sm:text-sm font-semibold text-white">
                    {active.title}
                  </figcaption>
                </figure>

                <p className="mt-3 sm:mt-4 text-xs sm:text-sm font-semibold text-text-primary">
                  More from our workbench
                </p>
                <div className="mt-2 grid grid-cols-3 gap-1.5 sm:gap-2">
                  {PHOTOS.filter((photo) => photo.id !== active.id).map((photo) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setActive(photo)}
                      aria-label={photo.title}
                      className="overflow-hidden rounded-lg sm:rounded-xl"
                    >
                      <img src={photo.src} alt="" className="h-16 sm:h-20 w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

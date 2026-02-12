import { useState, useEffect } from 'react';
import { getGallery } from '../api/client';

const CATEGORIES = ['All Projects', 'Kitchens', 'Bathrooms', 'Exteriors', 'Carpentry'];

const FALLBACK_GALLERY = [
  {
    id: 1,
    category: 'Kitchens',
    title: 'Marble Island Renovation',
    location: 'North Bellmore, NY',
    image: '/images/gallery-kitchen-1.jpg',
    aspect: '4/3',
    alt: 'Modern spacious kitchen with marble island and wooden stools',
  },
  {
    id: 2,
    category: 'Exteriors',
    title: 'Contemporary Facade',
    location: 'Merrick, NY',
    image: '/images/gallery-exterior-1.jpg',
    aspect: '3/4',
    alt: 'Modern house facade with large windows and manicured lawn',
  },
  {
    id: 3,
    category: 'Bathrooms',
    title: 'Gold & Marble Suite',
    location: 'Garden City, NY',
    image: '/images/gallery-bath-1.jpg',
    aspect: 'square',
    alt: 'Luxury bathroom with gold fixtures and marble vanity',
  },
  {
    id: 4,
    category: 'Carpentry',
    title: 'Custom Built-Ins',
    location: 'Wantagh, NY',
    image: '/images/gallery-carpentry-1.jpg',
    aspect: '16/10',
    alt: 'Spacious living room with custom built-in wooden cabinetry',
  },
  {
    id: 5,
    category: 'Kitchens',
    title: 'Dark Wood Modernism',
    location: 'Syosset, NY',
    image: '/images/gallery-kitchen-2.jpg',
    aspect: '3/4',
    alt: 'Minimalist kitchen corner with floating shelves and dark wood',
  },
  {
    id: 6,
    category: 'Exteriors',
    title: 'Oasis Pool & Patio',
    location: 'Massapequa, NY',
    image: '/images/gallery-exterior-2.jpg',
    aspect: '16/9',
    alt: 'Luxury backyard renovation with pool and modern patio furniture',
  },
  {
    id: 7,
    category: 'Bathrooms',
    title: 'Spa Retreat',
    location: 'Huntington, NY',
    image: '/images/gallery-bath-2.jpg',
    aspect: '4/5',
    alt: 'Spacious master bathroom with freestanding tub and large window',
  },
  {
    id: 8,
    category: 'Carpentry',
    title: 'Floating Staircase',
    location: 'Plainview, NY',
    image: '/images/gallery-carpentry-2.jpg',
    aspect: 'square',
    alt: 'Modern floating wooden staircase with glass railing',
  },
  {
    id: 9,
    category: 'Kitchens',
    title: 'Open Concept Living',
    location: 'North Bellmore, NY',
    image: '/images/hero.jpg',
    aspect: '4/3',
    alt: 'Open concept living and kitchen space',
  },
  {
    id: 10,
    category: 'Exteriors',
    title: 'Modern Residence',
    location: 'Long Island, NY',
    image: '/images/about-exterior.jpg',
    aspect: '3/4',
    alt: 'Modern house exterior with dark siding',
  },
  {
    id: 11,
    category: 'Carpentry',
    title: 'Fine Woodwork',
    location: 'Bellmore, NY',
    image: '/images/service-carpentry.jpg',
    aspect: '4/3',
    alt: 'Custom wooden shelving and carpentry',
  },
  {
    id: 12,
    category: 'Bathrooms',
    title: 'Elegant Vanity',
    location: 'North Bellmore, NY',
    image: '/images/service-kitchen-bath.jpg',
    aspect: '16/9',
    alt: 'Elegant bathroom and kitchen renovation',
  },
];

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(8);
  const [items, setItems] = useState(FALLBACK_GALLERY);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getGallery().then((data) => {
      if (data && data.length) setItems(data);
      setLoading(false);
    });
  }, []);

  const filteredItems =
    activeFilter === 'All Projects'
      ? items
      : items.filter((item) => item.category === activeFilter);

  const displayedItems = filteredItems.slice(0, visibleCount);
  const hasMore = filteredItems.length > visibleCount;

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  };

  const goToPrev = () => {
    setLightboxIndex((prev) => (prev <= 0 ? displayedItems.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setLightboxIndex((prev) => (prev >= displayedItems.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => () => { document.body.style.overflow = ''; }, []);

  const getAspectClass = (aspect) => {
    const map = { '4/3': 'aspect-[4/3]', '3/4': 'aspect-[3/4]', square: 'aspect-square', '16/10': 'aspect-[16/10]', '16/9': 'aspect-[16/9]', '4/5': 'aspect-[4/5]' };
    return map[aspect] || 'aspect-[4/3]';
  };

  return (
    <div id="gallery" className="pt-20 min-h-screen min-w-0 bg-background-dark">
      {/* Header */}
      <header className="relative pt-20 pb-12 sm:pt-24 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
          Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Masterpieces</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-slate-400">
          Explore our portfolio of premium renovations. From modern kitchens in North Bellmore to custom carpentry
          across Long Island, we build excellence.
        </p>
      </header>

      {/* Filter Bar */}
      <div className="sticky top-20 z-40 bg-background-dark/95 backdrop-blur-sm py-4 border-b border-slate-800 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start md:justify-center gap-3 overflow-x-auto no-scrollbar pb-2 md:pb-0 min-h-[44px]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveFilter(cat);
                  setVisibleCount(8);
                }}
                className={`whitespace-nowrap min-h-[44px] flex items-center px-5 sm:px-6 py-2.5 rounded-full text-sm font-semibold transition-all touch-manipulation ${
                  activeFilter === cat
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'bg-surface-dark text-slate-400 border border-slate-700 hover:border-primary hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Grid - show content immediately, subtle loading indicator */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {loading && (
          <p className="text-center text-slate-500 text-sm py-2">Updating gallery...</p>
        )}
        <div className="masonry-grid" id="gallery-grid">
          {displayedItems.map((item, index) => (
            <div
              key={item.id}
              className="masonry-item group relative gallery-card rounded-xl overflow-hidden bg-surface-dark shadow-xl cursor-pointer"
              onClick={() => openLightbox(index)}
              onKeyDown={(e) => e.key === 'Enter' && openLightbox(index)}
              role="button"
              tabIndex={0}
            >
              <div className={`${getAspectClass(item.aspect)} w-full relative overflow-hidden`}>
                <img
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out"
                  src={item.image}
                />
                <div className="overlay absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-primary text-xs font-bold uppercase tracking-wider mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-white text-xl font-bold mb-1">{item.title}</h3>
                  <div className="flex items-center text-slate-300 text-sm">
                    <span className="material-icons-outlined text-sm mr-1">location_on</span>
                    {item.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        {hasMore && (
          <div className="flex justify-center mt-12">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 8)}
              className="group flex items-center gap-2 px-8 py-3 rounded-full border border-slate-700 hover:border-primary bg-transparent text-slate-300 hover:text-primary transition-all duration-300"
            >
              <span className="font-semibold">Load More Projects</span>
              <span className="material-icons-outlined text-lg group-hover:translate-y-1 transition-transform">
                expand_more
              </span>
            </button>
          </div>
        )}

        {filteredItems.length === 0 && (
          <p className="text-center text-slate-400 py-12">No projects in this category yet.</p>
        )}
      </main>

      {/* Lightbox */}
      {lightboxOpen && displayedItems[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 flex justify-center items-center p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            type="button"
            className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <span className="material-icons-outlined text-4xl">close</span>
          </button>
          <button
            type="button"
            className="absolute left-6 text-slate-400 hover:text-white transition-colors hidden md:block z-10"
            onClick={(e) => {
              e.stopPropagation();
              goToPrev();
            }}
            aria-label="Previous image"
          >
            <span className="material-icons-outlined text-5xl">chevron_left</span>
          </button>
          <div
            className="max-w-6xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full flex justify-center">
              <img
                alt={displayedItems[lightboxIndex].alt}
                className="max-h-[80vh] object-contain shadow-2xl rounded-sm"
                src={displayedItems[lightboxIndex].image}
              />
            </div>
            <div className="mt-4 text-center">
              <h2 className="text-2xl font-bold text-white">{displayedItems[lightboxIndex].title}</h2>
              <p className="text-slate-400">{displayedItems[lightboxIndex].location}</p>
            </div>
          </div>
          <button
            type="button"
            className="absolute right-6 text-slate-400 hover:text-white transition-colors hidden md:block z-10"
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            aria-label="Next image"
          >
            <span className="material-icons-outlined text-5xl">chevron_right</span>
          </button>
        </div>
      )}
    </div>
  );
}

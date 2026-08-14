import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Image as ImageIcon, PlayCircle, X } from 'lucide-react'
import PageHero from '../components/PageHero'
import CtaBand from '../components/sections/CtaBand'
import Poster from '../components/ui/Poster'
import FilterBar from '../components/ui/FilterBar'
import { RevealGroup, revealItem } from '../components/ui/Reveal'
import { usePageTitle } from '../hooks/usePageTitle'
import { useResource } from '../hooks/useResource'
import { gallery } from '../data'

export default function GalleryPage() {
  usePageTitle('Qalereya')
  const { data: photos } = useResource('photos')
  const { data: videos } = useResource('videos')
  const [tab, setTab] = useState('photo')
  const [lightbox, setLightbox] = useState(null)

  const close = useCallback(() => setLightbox(null), [])
  const move = useCallback(
    (step) =>
      setLightbox((i) => (i === null ? i : (i + step + photos.length) % photos.length)),
    [photos.length],
  )

  // Klaviatura ilə idarə
  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, close, move])

  return (
    <>
      <PageHero
        eyebrow={gallery.eyebrow}
        title={gallery.title}
        intro="Yarışlardan, məşqlərdən və mükafatlandırma mərasimlərindən görüntülər."
        breadcrumbs={[{ label: 'Qalereya' }]}
      >
        <FilterBar
          label="Media növü"
          value={tab}
          onChange={setTab}
          options={[
            { value: 'photo', label: gallery.tabs.photo, count: photos.length },
            { value: 'video', label: gallery.tabs.video, count: videos.length },
          ]}
        />
      </PageHero>

      <section className="bg-base relative overflow-hidden py-16 lg:py-20">
        <div
          className="field-grid pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          {tab === 'photo' ? (
            <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {photos.map((photo, i) => (
                <motion.button
                  key={photo.src ?? i}
                  variants={revealItem}
                  type="button"
                  onClick={() => setLightbox(i)}
                  className="group border-line-subtle rounded-card hover:border-gold/50 relative aspect-[4/3] overflow-hidden border transition-colors"
                >
                  <Poster
                    src={photo.src}
                    alt={photo.caption}
                    seed={photo.caption}
                    icon={ImageIcon}
                  />
                  <span
                    className="from-photo-veil/90 absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute inset-x-0 bottom-0 p-4 text-left text-xs font-medium text-white">
                    {photo.caption}
                  </span>
                </motion.button>
              ))}
            </RevealGroup>
          ) : (
            <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((video, i) => (
                <motion.article
                  key={video.title ?? i}
                  variants={revealItem}
                  className="group border-line-subtle rounded-card bg-card hover:border-gold/50 overflow-hidden border transition-colors"
                >
                  <div className="relative aspect-video overflow-hidden">
                    {video.id ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${video.id}`}
                        title={video.title}
                        loading="lazy"
                        allowFullScreen
                        className="size-full"
                      />
                    ) : (
                      <>
                        <Poster src={video.thumb} alt={video.title} seed={video.title} />
                        <span className="absolute inset-0 grid place-items-center">
                          <PlayCircle
                            className="text-gold size-14 transition-transform group-hover:scale-110"
                            strokeWidth={1}
                            aria-hidden="true"
                          />
                        </span>
                      </>
                    )}
                  </div>
                  <div className="p-5">
                    <h2 className="text-fg text-sm font-semibold text-balance">{video.title}</h2>
                    {video.duration && (
                      <p className="text-fg-muted mt-1.5 text-xs tabular-nums">{video.duration}</p>
                    )}
                  </div>
                </motion.article>
              ))}
            </RevealGroup>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && photos[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-photo-veil/95 fixed inset-0 z-[70] grid place-items-center p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={photos[lightbox].caption}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Bağla"
              className="hover:text-gold absolute top-5 right-5 grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors"
            >
              <X className="size-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                move(-1)
              }}
              aria-label="Əvvəlki"
              className="hover:text-gold absolute left-4 grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors sm:left-8"
            >
              <ChevronLeft className="size-5" />
            </button>

            <motion.figure
              key={lightbox}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl"
            >
              <div className="rounded-card aspect-[4/3] overflow-hidden border border-white/15">
                <Poster
                  src={photos[lightbox].src}
                  alt={photos[lightbox].caption}
                  seed={photos[lightbox].caption}
                  imgClassName=""
                />
              </div>
              <figcaption className="mt-4 text-center text-sm text-white/80">
                {photos[lightbox].caption}
                <span className="mt-1 block text-xs text-white/50 tabular-nums">
                  {lightbox + 1} / {photos.length}
                </span>
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                move(1)
              }}
              aria-label="Növbəti"
              className="hover:text-gold absolute right-4 grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors sm:right-8"
            >
              <ChevronRight className="size-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBand secondary={{ label: 'Xəbərlər', href: '/xeberler' }} />
    </>
  )
}

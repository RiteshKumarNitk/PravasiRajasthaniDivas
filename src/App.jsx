import { useState } from 'react'
import {
  Calendar,
  MapPin,
  X,
  ZoomIn,
} from 'lucide-react'
import {
  DOCUMENTS,
  GALLERY_IMAGES,
  SITE_INFO,
} from './data/content'

export default function App() {
  const [lightboxImage, setLightboxImage] = useState(null)

  const activeDoc = DOCUMENTS[0]

  return (
    <div className="app-shell">
      <div className="spectrum-bar" aria-hidden="true" />

      <header className="site-header">
        <div className="header-inner">
          <a href="#top" className="brand">
            <img
              src={SITE_INFO.emblemImage}
              alt="Pravasi Rajasthan Emblem"
              className="brand-emblem"
            />
            <div className="brand-text">
              <span className="brand-org">{SITE_INFO.organization}</span>
              <span className="brand-title">{SITE_INFO.eventTitle}</span>
            </div>
          </a>

          {GALLERY_IMAGES.length > 0 && (
            <nav className="header-nav" aria-label="Page sections">
              <a href="#document" className="nav-link">
                Document
              </a>
              <a href="#gallery" className="nav-link">
                Images
              </a>
            </nav>
          )}

          <div className="event-pill">
            <Calendar size={14} />
            <span>{SITE_INFO.eventDate}</span>
            <span>•</span>
            <MapPin size={14} />
            <span>{SITE_INFO.venue}</span>
          </div>
        </div>
      </header>

      <main id="top" className="page-main">
        {/* Middle Document */}
        <section id="document" className="document-section">
          <div className="paper-frame">
            <div className="pdf-viewer-wrap">
              <iframe
                key={activeDoc.fileUrl}
                src={`${activeDoc.fileUrl}#toolbar=0&navpanes=0&view=FitH`}
                title={activeDoc.title}
                className="pdf-iframe"
              />
            </div>
          </div>
        </section>

        {/* Images */}
        {GALLERY_IMAGES.length > 0 && (
          <section id="gallery" className="gallery-section">
            <div className="gallery-grid">
              {GALLERY_IMAGES.map((item) => (
                <article key={item.id} className="gallery-card">
                  <button
                    type="button"
                    className="gallery-img-btn"
                    onClick={() => setLightboxImage(item)}
                  >
                    <img src={item.src} alt={item.title} className="gallery-img" />
                  </button>
                  <div className="gallery-body">
                    <h3 className="gallery-title">{item.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      {lightboxImage && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header">
              <h3
                className="lightbox-title"
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                <ZoomIn size={16} />
                {lightboxImage.title}
              </h3>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightboxImage(null)}
              >
                <X size={15} />
                Close
              </button>
            </div>
            <div className="lightbox-body">
              <img src={lightboxImage.src} alt={lightboxImage.title} className="lightbox-img" />
            </div>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <div className="footer-inner">
          <span>
            <strong>{SITE_INFO.organization}</strong> • {SITE_INFO.eventTitle}
          </span>
          <span>
            {SITE_INFO.eventDate} • {SITE_INFO.venue}
          </span>
        </div>
      </footer>
    </div>
  )
}

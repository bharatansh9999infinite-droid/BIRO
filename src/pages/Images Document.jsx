
import React, { useEffect, useMemo, useState } from "react";
import "./Images Document.css";

import image1 from "../assets/image-1.png";
import image2 from "../assets/image-2.png";
import image3 from "../assets/image-3.png";
import PDFReader from "../components/PDFReader";
import geneticsPDF from "../assets/genetics.pdf";

const MEDIA_ITEMS = [
  {
    id: 1,
    title: "Ruchika Rathore",
    description: "Community gallery collection.",
    type: "image",
    url: image1,
    date: "2026-12-13",
    category: "Community",
  },
  {
    id: 2,
    title: "Shreya Goshal",
    description: "Community gallery collection.",
    type: "image",
    url: image2,
    date: "2026-12-13",
    category: "Community",
  },
  {
    id: 3,
    title: "Dharmeindra Sir",
    description: "Community gallery collection.",
    type: "image",
    url: image3,
    date: "2026-12-13",
    category: "Community",
  },
];

const DIGITAL_BOOKS = [
  {
    id: 1,
    title: "Genetics",
    description: "Explore the fundamentals of Genetics.",
    file: geneticsPDF,
    category: "Science",
    access: "Free",
    format: "PDF",
  },
];

const FILTERS = [
  { label: "All Files", value: "all" },
  { label: "Images", value: "image" },
];

function ImagesDocuments() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [openBook, setOpenBook] = useState(null);

  const filteredItems = useMemo(() => {
    let items = MEDIA_ITEMS.filter((item) => {
      const matchesFilter =
        activeFilter === "all" || item.type === activeFilter;

      const query = search.toLowerCase().trim();

      const matchesSearch =
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });

    items = [...items].sort((a, b) => {
      if (sort === "oldest") {
        return new Date(a.date) - new Date(b.date);
      }

      if (sort === "az") {
        return a.title.localeCompare(b.title);
      }

      return b.id - a.id;
    });

    return items;
  }, [activeFilter, search, sort]);

  useEffect(() => {
    if (!selectedImage && !openBook) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
        setOpenBook(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage, openBook]);

  const openImage = (item) => {
    setSelectedCard(item.id);
    setSelectedImage(item);
  };

  const closeViewer = () => {
    setSelectedImage(null);
  };

  const imageCount = MEDIA_ITEMS.length;
  const bookCount = DIGITAL_BOOKS.length;

  return (
    <main className="id-page">
      <div className="id-background-glow id-glow-one" />
      <div className="id-background-glow id-glow-two" />

      <div className="id-container">

        {/* HEADER */}
        <header className="id-header">
          <a className="id-brand" href="/">
            <span className="id-brand-icon">B</span>
            <span>
              BIRO <strong>COMMUNITY</strong>
            </span>
          </a>

          <span className="id-header-status">
            <span className="id-status-dot" />
            COMMUNITY ARCHIVE
          </span>
        </header>

        {/* HERO */}
        <section className="id-hero">
          <div className="id-hero-content">
            <span className="id-eyebrow">
              <span className="id-eyebrow-line" />
              THE COMMUNITY LIBRARY
            </span>

            <h1>
              Digital <span>Library</span>
              <br />
              & Resources<span className="id-title-dot">.</span>
            </h1>

            <p>
              Explore community photographs, documents, posts
              and digital books collected in one beautiful space.
            </p>

            <div className="id-hero-actions">
              <a href="#id-gallery" className="id-primary-button">
                Explore Collection
                <span>↗</span>
              </a>

              <span className="id-hero-caption">
                A COLLECTION OF COMMUNITY MEMORIES
              </span>
            </div>
          </div>

          <div className="id-hero-visual">
            <div className="id-orbit id-orbit-one" />
            <div className="id-orbit id-orbit-two" />

            <div className="id-visual-card id-visual-card-back">
              <span>ARCHIVE</span>

              <div className="id-visual-lines">
                <i />
                <i />
                <i />
              </div>
            </div>

            <div className="id-visual-card id-visual-card-front">
              <div className="id-visual-icon">▧</div>
              <span>COMMUNITY</span>

              <strong>
                Memories
                <br />
                & Resources
              </strong>

              <div className="id-visual-bottom">
                <span>BIRO ARCHIVE</span>
                <span>✳</span>
              </div>
            </div>

            <span className="id-floating-star">✳</span>
            <span className="id-floating-plus">+</span>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="id-stats">
          <div className="id-stat">
            <span className="id-stat-number">
              {String(imageCount + bookCount).padStart(2, "0")}
            </span>
            <span className="id-stat-label">TOTAL FILES</span>
          </div>

          <div className="id-stat-divider" />

          <div className="id-stat">
            <span className="id-stat-number">
              {String(imageCount).padStart(2, "0")}
            </span>
            <span className="id-stat-label">IMAGES</span>
          </div>

          <div className="id-stat-divider" />

          <div className="id-stat">
            <span className="id-stat-number">00</span>
            <span className="id-stat-label">DOCUMENTS</span>
          </div>

          <div className="id-stat-divider" />

          <div className="id-stat">
            <span className="id-stat-number">
              {String(bookCount).padStart(2, "0")}
            </span>
            <span className="id-stat-label">BOOKS</span>
          </div>
        </section>

        {/* 1. IMAGES SECTION */}
        <section className="id-gallery-section" id="id-gallery">
          <div className="id-section-heading">
            <div>
              <span className="id-eyebrow">
                <span className="id-eyebrow-line" />
                SECTION 01
              </span>

              <h2>
                Community <span>Images.</span>
              </h2>

              <p>Photographs and memories from our community.</p>
            </div>

            <span className="id-section-count">
              {String(filteredItems.length).padStart(2, "0")} ITEMS
            </span>
          </div>

          <div className="id-toolbar">
            <div className="id-search">
              <span className="id-search-icon">⌕</span>

              <input
                type="search"
                placeholder="Search images by name..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search images"
              />

              {search && (
                <button
                  type="button"
                  className="id-clear-search"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="id-sort">
              <label htmlFor="id-sort-select">SORT BY</label>

              <select
                id="id-sort-select"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="az">Name A–Z</option>
              </select>
            </div>
          </div>

          <div className="id-filter-row">
            <div className="id-filters">
              {FILTERS.map((filter) => (
                <button
                  type="button"
                  key={filter.value}
                  className={`id-filter ${
                    activeFilter === filter.value ? "active" : ""
                  }`}
                  onClick={() => setActiveFilter(filter.value)}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <span className="id-results">
              SHOWING {filteredItems.length} RESULTS
            </span>
          </div>

          {filteredItems.length > 0 ? (
            <div className="id-grid">
              {filteredItems.map((item, index) => (
                <article
                  key={item.id}
                  className={`id-card ${
                    selectedCard === item.id ? "id-card-selected" : ""
                  }`}
                  style={{ "--card-index": index }}
                  onClick={() => openImage(item)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openImage(item);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View ${item.title}`}
                >
                  <div className="id-card-media">
                    <img src={item.url} alt={item.title} loading="lazy" />

                    <span className="id-card-type">IMAGE</span>
                    <span className="id-card-open">↗</span>
                  </div>

                  <div className="id-card-content">
                    <div className="id-card-meta">
                      <span>{item.category}</span>
                      <span>{item.date}</span>
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <div className="id-card-footer">
                      <span>VIEW FULL IMAGE</span>
                      <span className="id-card-arrow">↗</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="id-empty">
              <span className="id-empty-icon">⌕</span>
              <h3>No images found</h3>
              <p>Try another name or change the filter.</p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveFilter("all");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        {/* 2. DOCUMENTS SECTION */}
        <section className="id-gallery-section" id="id-documents">
          <div className="id-section-heading">
            <div>
              <span className="id-eyebrow">
                <span className="id-eyebrow-line" />
                SECTION 02
              </span>

              <h2>
                Community <span>Documents.</span>
              </h2>

              <p>PDFs, presentations and useful community resources.</p>
            </div>

            <span className="id-section-count">00 ITEMS</span>
          </div>

          <div className="id-empty">
            <span className="id-empty-icon">▤</span>
            <h3>Documents Coming Soon</h3>
            <p>Community documents will be added here.</p>
          </div>
        </section>

        {/* 3. POSTS SECTION */}
        <section className="id-gallery-section" id="id-posts">
          <div className="id-section-heading">
            <div>
              <span className="id-eyebrow">
                <span className="id-eyebrow-line" />
                SECTION 03
              </span>

              <h2>
                Community <span>Posts.</span>
              </h2>

              <p>Updates, announcements and community posts.</p>
            </div>

            <span className="id-section-count">COMING SOON</span>
          </div>

          <div className="id-empty">
            <span className="id-empty-icon">✎</span>
            <h3>Posts Coming Soon</h3>
            <p>Community posts will appear here.</p>
          </div>
        </section>

        {/* 4. DIGITAL BOOKS SECTION */}
        <section className="id-gallery-section" id="id-books">
          <div className="id-section-heading">
            <div>
              <span className="id-eyebrow">
                <span className="id-eyebrow-line" />
                SECTION 04
              </span>

              <h2>
                Digital <span>Books.</span>
              </h2>

              <p>Read and explore our digital book collection.</p>
            </div>

            <span className="id-section-count">
              {String(bookCount).padStart(2, "0")} BOOKS
            </span>
          </div>

          <div className="id-grid">
            {DIGITAL_BOOKS.map((book) => (
              <article className="id-card" key={book.id}>
                <div className="id-card-media id-book-cover">
                  <div className="id-book-cover-content">
                    <span>BIRO DIGITAL LIBRARY</span>
                    <strong>{book.title}</strong>
                    <span>{book.category}</span>
                    <span className="id-book-pdf">PDF BOOK</span>
                  </div>

                  <span className="id-card-type">PDF</span>
                </div>

                <div className="id-card-content">
                  <div className="id-card-meta">
                    <span>{book.category}</span>
                    <span>{book.format}</span>
                  </div>

                  <h3>{book.title}</h3>
                  <p>{book.description}</p>

                  <div className="id-book-access">
                    <span className="id-free-badge">FREE</span>
                    <span>Available to read and download</span>
                  </div>

                  <div className="id-book-actions">
                    <button
                      type="button"
                      className="id-primary-button"
                      onClick={() => setOpenBook(book)}
                    >
                      Read Book ↗
                    </button>

                    <a
                      className="id-primary-button"
                      href={book.file}
                      download="Genetics.pdf"
                    >
                      Download ↓
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="id-footer">
          <div className="id-footer-brand">
            <span className="id-brand-icon">B</span>
            <span>
              BIRO <strong>COMMUNITY</strong>
            </span>
          </div>

          <p>
            Preserving memories. Sharing knowledge. Building community.
          </p>

          <span className="id-footer-copy">
            © {new Date().getFullYear()} BIRO COMMUNITY
          </span>
        </footer>
      </div>

      {/* IMAGE VIEWER */}
      {selectedImage && (
        <div
          className="id-lightbox"
          onClick={closeViewer}
          role="presentation"
        >
          <button
            type="button"
            className="id-lightbox-close"
            onClick={closeViewer}
            aria-label="Close image viewer"
          >
            ×
          </button>

          <div
            className="id-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={selectedImage.url} alt={selectedImage.title} />

            <div className="id-lightbox-caption">
              <div>
                <strong>{selectedImage.title}</strong>
                <span>{selectedImage.description}</span>
              </div>

              <span>{selectedImage.date}</span>

              <a
                className="id-primary-button"
                href={selectedImage.url}
                download={`${selectedImage.title}.png`}
                onClick={(event) => event.stopPropagation()}
              >
                Download Image ↓
              </a>
            </div>
          </div>
        </div>
      )}

      {/* PDF READER */}
      {openBook && (
        <PDFReader
          file={openBook.file}
          title={openBook.title}
          onClose={() => setOpenBook(null)}
        />
      )}
    </main>
  );
}

export default ImagesDocuments;

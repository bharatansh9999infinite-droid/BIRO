
import React, { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function PDFReader({ file, title = "Digital Book", onClose }) {
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.1);
  const [error, setError] = useState("");

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setPageNumber(1);
    setError("");
  }

  return (
    <div className="pdf-reader">
      <header className="pdf-reader-header">
        <h2>{title}</h2>
        <button onClick={onClose} type="button">
          Close ✕
        </button>
      </header>

      <div className="pdf-reader-toolbar">
        <button
          onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
          disabled={pageNumber <= 1}
        >
          Previous
        </button>

        <span>
          Page {pageNumber} / {numPages || "--"}
        </span>

        <button
          onClick={() =>
            setPageNumber((p) => Math.min(numPages, p + 1))
          }
          disabled={pageNumber >= numPages}
        >
          Next
        </button>

        <button
          onClick={() => setScale((s) => Math.max(0.6, s - 0.1))}
        >
          −
        </button>

        <span>{Math.round(scale * 100)}%</span>

        <button
          onClick={() => setScale((s) => Math.min(2, s + 0.1))}
        >
          +
        </button>
      </div>

      <main className="pdf-reader-content">
        {error ? (
          <p>{error}</p>
        ) : (
          <Document
            file={file}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={() => setError("PDF load nahi ho paayi. File check karein.")}
            loading={<p>Book loading...</p>}
          >
            <Page
              pageNumber={pageNumber}
              scale={scale}
              renderTextLayer={true}
              renderAnnotationLayer={true}
            />
          </Document>
        )}
      </main>
    </div>
  );
}

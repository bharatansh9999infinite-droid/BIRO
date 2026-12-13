
import React, { useState } from "react";
import logo from "../assets/BIRO.png";

import biologyPDF from "../assets/biology_core_notes.pdf";
import chemistryPDF from "../assets/chemistry_core_notes.pdf";
import sciencePDF1 from "../assets/up-board-class10-science-paper-1.pdf";
import sciencePDF2 from "../assets/up-board-class10-science-paper-2.pdf";
import sciencePDF3 from "../assets/up-board-class10-science-paper-3.pdf";
import sciencePDF4 from "../assets/up-board-class10-science-paper-4.pdf";
import sciencePDF5 from "../assets/up-board-class10-science-paper-5.pdf";

import "./NotesVault.css";

const tabs = [
  { id: "notes", label: "Notes", icon: "▤" },
  { id: "messages", label: "Messages", icon: "✉" },
  { id: "texts", label: "Texts", icon: "▤" },
  { id: "updates", label: "Updates", icon: "↻" },
];

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v11m-4-4 4 4 4-4M5 16v4h14v-4" />
    </svg>
  );
}

function EnvelopeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 6c-2.5-2-5-2-9-1v15c4-1 6.5-1 9 1m0-15c2.5-2 5-2 9-1v15c-4-1-6.5-1-9 1m0-15v15" />
      <path d="M6 9h3M6 12h3m9-3h-2m2 3h-2" />
    </svg>
  );
}

function NotesVault() {
  const [activeTab, setActiveTab] = useState("notes");

  // ALL NOTES AND PDF DOCUMENTS
  const notes = [
    {
      id: "science-paper-1",
      subjectName: "SCIENCE PRACTICE PAPER BOARD 1",
      title: "SCIENCE PRACTICE PAPER BOARD 1",
      subtitle: "UP Board Class 10 | Science",
      description:
        "UP Board Class 10 Science Practice Paper 1 with Physics, Chemistry and Biology questions. Complete 70 Marks examination practice paper.",
      metaLabel: "DOCUMENT FORMAT:",
      metaValue: "PDF DOCUMENT",
      fileSize: "PDF",
      fileName: "up-board-class10-science-paper-1.pdf",
      file: sciencePDF1,
    },
    {
      id: "science-paper-2",
      subjectName: "SCIENCE PRACTICE PAPER BOARD 2",
      title: "SCIENCE PRACTICE PAPER BOARD 2",
      subtitle: "UP Board Class 10 | Science",
      description:
        "UP Board Class 10 Science Practice Paper 2 for Physics, Chemistry and Biology examination preparation.",
      metaLabel: "DOCUMENT FORMAT:",
      metaValue: "PDF DOCUMENT",
      fileSize: "PDF",
      fileName: "up-board-class10-science-paper-2.pdf",
      file: sciencePDF2,
    },
    {
      id: "science-paper-3",
      subjectName: "SCIENCE PRACTICE PAPER BOARD 3",
      title: "SCIENCE PRACTICE PAPER BOARD 3",
      subtitle: "UP Board Class 10 | Science",
      description:
        "UP Board Class 10 Science Practice Paper 3 for complete examination practice and revision.",
      metaLabel: "DOCUMENT FORMAT:",
      metaValue: "PDF DOCUMENT",
      fileSize: "PDF",
      fileName: "up-board-class10-science-paper-3.pdf",
      file: sciencePDF3,
    },
    {
      id: "science-paper-4",
      subjectName: "SCIENCE PRACTICE PAPER BOARD 4",
      title: "SCIENCE PRACTICE PAPER BOARD 4",
      subtitle: "UP Board Class 10 | Science",
      description:
        "UP Board Class 10 Science Practice Paper 4 for Physics, Chemistry and Biology preparation.",
      metaLabel: "DOCUMENT FORMAT:",
      metaValue: "PDF DOCUMENT",
      fileSize: "PDF",
      fileName: "up-board-class10-science-paper-4.pdf",
      file: sciencePDF4,
    },
    {
      id: "science-paper-5",
      subjectName: "SCIENCE PRACTICE PAPER BOARD 5",
      title: "SCIENCE PRACTICE PAPER BOARD 5",
      subtitle: "UP Board Class 10 | Science",
      description:
        "UP Board Class 10 Science Practice Paper 5 for examination preparation and revision.",
      metaLabel: "DOCUMENT FORMAT:",
      metaValue: "PDF DOCUMENT",
      fileSize: "PDF",
      fileName: "up-board-class10-science-paper-5.pdf",
      file: sciencePDF5,
    },
    {
      id: "biology-notes",
      subjectName: "Class 10th Complete Biology",
      title: "Class 10th Complete Biology",
      subtitle: "Handwritten Modules",
      description:
        "Class 10th Complete Biology Handwritten Modules with detailed diagrams, important concepts, and exam-oriented notes.",
      metaLabel: "CAPACITY STORAGE SIZE:",
      metaValue: "4.8 MB",
      fileSize: "4.8 MB",
      fileName: "biology_core_notes.pdf",
      file: biologyPDF,
    },
    {
      id: "chemistry-notes",
      subjectName: "Class 10th Chemistry chapter-1",
      title: "Class 10th  Chemistry chapter-1",
      subtitle: "Handwritten Modules",
      description:
        "Class 10th Chemistry chapter-1 Handwritten Modules with detailed diagrams, important concepts, and exam-oriented notes.",
      metaLabel: "CAPACITY STORAGE SIZE:",
      metaValue: "4.8 MB",
      fileSize: "4.8 MB",
      fileName: "chemistry_core_notes.pdf",
      file: chemistryPDF,
    },
  ];
  

  return (
    <section className="notes-vault-container">
      <aside className="vault-sidebar">
        <div className="sidebar-brand">
          <img
            src={logo}
            alt="BIRO Logo"
            className="biro-vault-logo-img"
          />
        </div>

        <button
          type="button"
          className="sidebar-subject active"
          onClick={() => setActiveTab("notes")}
        >
          <span className="sidebar-chat-icon">▣</span>
          <span>BHARATANSH - TELEGRAPH</span>
        </button>

        <div className="sidebar-footer">
          <span className="sidebar-status-dot" />
          BIRO NOTES VAULT
        </div>
      </aside>

      <main className="vault-main">
        <header className="stream-header">
          <div className="vault-heading-icon">
            <BookIcon />
          </div>

          <div className="vault-heading-content">
            <h1 className="dynamic-visible-header">
              BHARATANSH - TELEGRAPH
            </h1>

            <p className="vault-subtitle">
              <span className="subtitle-bolt">ϟ</span>
              Bharatansh Max Premium Respiratory Course
            </p>
          </div>
        </header>

        <nav className="vault-tabs" aria-label="Notes sections">
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab.id}
              className={`vault-tab ${
                activeTab === tab.id ? "vault-tab-active" : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={activeTab === tab.id}
            >
              <span className="vault-tab-icon">
                {tab.icon}
              </span>

              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="vault-content">

          {/* NOTES SECTION */}
          {activeTab === "notes" && (
            <div className="vault-notes-list">
              {notes.map((note) => (
                <article
                  className="note-glass-card"
                  key={note.id}
                >
                  <div className="note-card-main">

                    <div className="note-card-badges">
                      <a
                        className="note-subject-badge"
                        href={note.file}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <BookIcon />
                        <span>{note.subjectName}</span>
                      </a>

                      <a
                        className="note-view-badge"
                        href={note.file}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <EnvelopeIcon />
                        <span>View Notes</span>
                      </a>
                    </div>

                    <h2>{note.title}</h2>

                    <h3>{note.subtitle}</h3>

                    <p className="note-description">
                      {note.description}
                    </p>

                    <div className="note-meta">
                      <span className="note-file-size">
                        <span className="meta-file-icon">
                          ▤
                        </span>

                        {note.metaLabel}{" "}
                        <strong>{note.metaValue}</strong>
                      </span>

                      <span className="note-security">
                        <span className="security-icon">
                          ⬡
                        </span>

                        Verified Security Node Data
                      </span>
                    </div>
                  </div>

                  <div className="note-card-actions">

                    {/* VIEW PDF */}
                    <a
                      href={note.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="round-action view-action"
                      aria-label={`View ${note.title}`}
                      title="View Notes"
                    >
                      <EnvelopeIcon />
                    </a>

                    <span className="action-divider" />

                    {/* DOWNLOAD PDF */}
                    <a
                      href={note.file}
                      download={note.fileName}
                      className="round-action download-action"
                      aria-label={`Download ${note.title} PDF`}
                      title="Download PDF"
                    >
                      <DownloadIcon />
                    </a>

                  </div>
                </article>
              ))}
            </div>
          )}

          {/* MESSAGES SECTION */}
          {activeTab === "messages" && (
            <section className="vault-empty-card">
              <div className="empty-icon">
                <EnvelopeIcon />
              </div>

              <h2>Messages</h2>

              <p>
                Messages from the BIRO team will appear here.
              </p>
            </section>
          )}

          {/* TEXTS SECTION */}
          {activeTab === "texts" && (
            <section className="vault-empty-card">
              <div className="empty-icon">
                <BookIcon />
              </div>

              <h2>Texts</h2>

              <p>
                Text-based study material will appear here.
              </p>
            </section>
          )}

          {/* UPDATES SECTION */}
          {activeTab === "updates" && (
            <section className="vault-empty-card">
              <div className="empty-icon">
                <span className="updates-symbol">↻</span>
              </div>

              <h2>Updates</h2>

              <p>
                The latest notes and course updates will appear here.
              </p>
            </section>
          )}

        </div>

        {/* FOOTER */}
        <footer className="vault-footer">
          <span className="footer-status">
            <span className="sidebar-status-dot" />
            BIRO EDUCATIONAL REPOSITORY
          </span>

          <a
            href={notes[0].file}
            download={notes[0].fileName}
            className="sample-download-button"
            title="Download Science Practice Paper 1"
          >
            <DownloadIcon />

            <span>Download Science Paper</span>
          </a>
        </footer>

      </main>
    </section>
  );
}

export default NotesVault;

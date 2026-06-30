"use client";

import { useState } from "react";
import "./ProjectNotice.css";

export default function ProjectNotice() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="portfolio-project-notice-trigger"
        onClick={() => setOpen(true)}
        aria-label="Project Notice"
      >
        <i className="fa-solid fa-circle-info"></i>
      </button>

      {open && (
        <div
          className="portfolio-project-notice-overlay"
          onClick={() => setOpen(false)}
        >
          <div
            className="portfolio-project-notice-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="portfolio-project-notice-close"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>

            <div className="portfolio-project-notice-icon">
              <i className="fa-solid fa-circle-info"></i>
            </div>

            <h3>Project Notice</h3>

            <p>
              This website is a demonstration portfolio project and is not the
              author's official portfolio.
            </p>

            <p>
              The projects, experience, skills, testimonials, and personal
              information shown throughout this website are placeholder content
              created for presentation purposes.
            </p>

            <p>
              To explore the author's official portfolio, latest work, and
              contact information, please visit the website below.
            </p>

            <a
              href="https://muddasar-ali.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-project-notice-link"
            >
              View Official Portfolio
            </a>
          </div>
        </div>
      )}
    </>
  );
}
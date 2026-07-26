import React, { useState } from "react";
import { testimonials } from "../data/portfolio";

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const prev = () => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <div className="relative">
      <article className="card-surface mx-auto max-w-3xl p-8 sm:p-10">
        <svg
          className="mb-4 h-8 w-8 text-first opacity-40"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
        <blockquote>
          <p className="text-lg leading-relaxed text-ink font-lusitana sm:text-xl">
            "{current.quote}"
          </p>
        </blockquote>
        <footer className="mt-6 flex items-center gap-4 border-t border-black/10 pt-6">
          <img
            src={current.image}
            alt=""
            className="h-12 w-12 rounded-full border-2 border-black object-cover"
          />
          <div>
            <cite className="not-italic font-itim text-lg">{current.name}</cite>
            <p className="text-sm text-ink-muted font-lusitana">{current.role}</p>
          </div>
        </footer>
      </article>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black bg-white shadow-card-sm transition hover:-translate-y-0.5 hover:bg-base"
          aria-label="Previous testimonial"
        >
          ←
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-first" : "w-2 bg-black/20 hover:bg-black/40"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black bg-white shadow-card-sm transition hover:-translate-y-0.5 hover:bg-base"
          aria-label="Next testimonial"
        >
          →
        </button>
      </div>
    </div>
  );
}

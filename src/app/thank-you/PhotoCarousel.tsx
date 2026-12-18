"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Camera, ChevronLeft, ChevronRight } from "lucide-react";

// To add photos: put the files in /public/thank-you/ and list them here.
// If this list is empty, numbered placeholders are shown instead.
const PHOTOS: { src: string; alt: string }[] = [
  { src: "/thank-you/party-1.jpg", alt: "Five guests in holiday sweaters smiling by the Christmas tree" },
  { src: "/thank-you/party-2.jpg", alt: "A guest laughing beside the decorated Christmas tree" },
  { src: "/thank-you/party-3.jpg", alt: "Four friends posing together at the party" },
  { src: "/thank-you/party-4.jpg", alt: "Guests dancing and chatting in the gallery space" },
  { src: "/thank-you/party-5.jpg", alt: "A Monarch Housing Partners sticker held up at the party" },
  { src: "/thank-you/party-6.jpg", alt: "The DJ smiling behind the turntables" },
  { src: "/thank-you/party-7.jpg", alt: "Three guests in holiday sweaters smiling together" },
  { src: "/thank-you/DSC_6785.jpg", alt: "Guests painting wooden ornaments at the craft table" },
  { src: "/thank-you/DSC_6803.jpg", alt: "Marshmallows roasting over the fire pit" },
  { src: "/thank-you/DSC_6807.jpg", alt: "A guest and a little girl in pink headphones smiling at the craft table" },
  { src: "/thank-you/DSC_6811.jpg", alt: "A guest hand-painting a wooden ornament" },
  { src: "/thank-you/DSC_6830.jpg", alt: "Two finished hand-painted ornaments held up" },
  { src: "/thank-you/DSC_6844.jpg", alt: "A guest dancing with a little girl in a Santa dress" },
  { src: "/thank-you/DSC_6853.jpg", alt: "A smiling guest holding a microphone" },
  { src: "/thank-you/DSC_6859.jpg", alt: "The crowd gathered in the gallery space" },
];

const PLACEHOLDER_COUNT = 5;
const GAP = 16;

export default function PhotoCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [centered, setCentered] = useState<number[]>([]);
  const count = PHOTOS.length || PLACEHOLDER_COUNT;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const slides = Array.from(track.children) as HTMLElement[];
      if (!slides.length) return;
      const step = slides[0].offsetWidth + GAP;
      const left = track.scrollLeft;
      const width = track.clientWidth;
      const end = left + width >= track.scrollWidth - 4;
      setAtStart(left <= 4);
      setAtEnd(end);
      setActive(end ? count - 1 : Math.min(count - 1, Math.round(left / step)));
      // Photos whose center sits in the middle half of the view are shown uncropped.
      const mid: number[] = [];
      slides.forEach((s, i) => {
        const center = s.offsetLeft - track.offsetLeft + s.offsetWidth / 2 - left;
        if (center > width * 0.25 && center < width * 0.75) mid.push(i);
      });
      setCentered(mid);
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [count]);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = Math.max(0, Math.min(count - 1, i));
    const slide = track.children[target] as HTMLElement | undefined;
    if (!slide) return;
    const max = track.scrollWidth - track.clientWidth;
    track.scrollTo({ left: Math.min(max, slide.offsetLeft - track.offsetLeft), behavior: "smooth" });
  };

  // Arrows move one photo from wherever the carousel is now, so they also work at the end.
  const move = (dir: 1 | -1) => {
    const track = trackRef.current;
    const slide = track?.firstElementChild as HTMLElement | null;
    if (!track || !slide) return;
    const step = slide.offsetWidth + GAP;
    const current = Math.round(track.scrollLeft / step);
    track.scrollTo({ left: Math.max(0, (current + dir) * step), behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Photos from the party"
      >
        {Array.from({ length: count }).map((_, i) => {
          const photo = PHOTOS[i];
          const full = centered.includes(i);
          return (
            <div
              key={i}
              className="relative snap-start shrink-0 w-[75%] sm:w-[40%] lg:w-[24%] aspect-[3/4] rounded-2xl overflow-hidden border border-[#EAE6DD] bg-[#1D3557]"
            >
              {photo ? (
                <>
                  <Image
                    src={photo.src}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 75vw"
                    className={"object-cover scale-110 blur-xl transition-opacity duration-300 " + (full ? "opacity-60" : "opacity-0")}
                  />
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 75vw"
                    className={full ? "object-contain" : "object-cover object-[center_35%]"}
                  />
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EAE6DD] to-[#DCC9A3]/60 text-[#1D3557]/60">
                  <Camera className="w-9 h-9" strokeWidth={1.5} aria-hidden="true" />
                  <span className="text-sm font-medium">Photo {i + 1}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={atStart}
          aria-label="Previous photo"
          className="w-11 h-11 rounded-full border border-[#1D3557]/20 text-[#1D3557] flex items-center justify-center hover:bg-[#1D3557] hover:text-white transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#1D3557]"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <div className="flex gap-2">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={"Go to photo " + (i + 1)}
              aria-current={i === active}
              className={"h-2 rounded-full transition-all " + (i === active ? "w-6 bg-[#C8A96B]" : "w-2 bg-[#1D3557]/20")}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => move(1)}
          disabled={atEnd}
          aria-label="Next photo"
          className="w-11 h-11 rounded-full border border-[#1D3557]/20 text-[#1D3557] flex items-center justify-center hover:bg-[#1D3557] hover:text-white transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#1D3557]"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

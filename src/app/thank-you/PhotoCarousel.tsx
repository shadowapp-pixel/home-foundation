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

export default function PhotoCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = PHOTOS.length || PLACEHOLDER_COUNT;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const slide = track.firstElementChild as HTMLElement | null;
      if (!slide) return;
      const step = slide.offsetWidth + 16;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      setActive(atEnd ? count - 1 : Math.min(count - 1, Math.round(track.scrollLeft / step)));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [count]);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = Math.max(0, Math.min(count - 1, i));
    const slide = track.children[target] as HTMLElement | undefined;
    if (slide) track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: "smooth" });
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
          return (
            <div
              key={i}
              className="relative snap-start shrink-0 w-[75%] sm:w-[40%] lg:w-[24%] aspect-[3/4] rounded-2xl overflow-hidden border border-[#EAE6DD]"
            >
              {photo ? (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 75vw"
                  className="object-cover object-[center_35%]"
                />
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
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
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
              aria-label={`Go to photo ${i + 1}`}
              aria-current={i === active}
              className={`h-2 rounded-full transition-all ${
                i === active ? "w-6 bg-[#C8A96B]" : "w-2 bg-[#1D3557]/20"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => goTo(active + 1)}
          disabled={active === count - 1}
          aria-label="Next photo"
          className="w-11 h-11 rounded-full border border-[#1D3557]/20 text-[#1D3557] flex items-center justify-center hover:bg-[#1D3557] hover:text-white transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#1D3557]"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

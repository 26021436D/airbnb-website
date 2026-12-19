import NavBar from "@/components/NavBar";
import { Button } from "@/components/Button/Button";
import { GuestFavourite } from "@/components/GuestFavourite/GuestFavourite";
import { Card } from "@/components/Card/Card";
import { Chips } from "@/components/Chips/Chips";
import { useState, useEffect } from "react";
import { AboutIcon, type AboutIconType } from "@/components/AboutIcon/AboutIcon";
import { ButtonIcon } from "@/components/ButtonIcon/ButtonIcon";
import { imageUrl } from "@/assets/images";

// Footer Icons
const PrivacyIcon = () => (
  <svg width="26" height="12" viewBox="0 0 26 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_389_7465)">
      <path d="M20 0.5H6C2.96243 0.5 0.5 2.96243 0.5 6C0.5 9.03757 2.96243 11.5 6 11.5H20C23.0376 11.5 25.5 9.03757 25.5 6C25.5 2.96243 23.0376 0.5 20 0.5Z" fill="white"/>
      <path d="M14 1H21C22.3261 1 23.5979 1.52678 24.5355 2.46447C25.4732 3.40215 26 4.67392 26 6C26 7.32608 25.4732 8.59785 24.5355 9.53553C23.5979 10.4732 22.3261 11 21 11H11L14 1Z" fill="#0066FF"/>
      <path d="M4.5 6.5L6.274 8.274C6.30092 8.30061 6.33353 8.32075 6.36937 8.33292C6.40521 8.34509 6.44335 8.34896 6.4809 8.34424C6.51846 8.33952 6.55445 8.32634 6.58617 8.30568C6.61789 8.28503 6.6445 8.25744 6.664 8.225L9.5 3.5" strokeLinecap="round" stroke="#0066FF"/>
      <path d="M16.5 3.5L19 6M19 6L21.5 8.5M19 6L21.5 3.5M19 6L16.5 8.5" strokeLinecap="round" stroke="white"/>
      <path d="M6 0.5H20C23.0376 0.5 25.5 2.96243 25.5 6C25.5 9.03757 23.0376 11.5 20 11.5H6C2.96243 11.5 0.5 9.03757 0.5 6C0.5 2.96243 2.96243 0.5 6 0.5Z" stroke="#0066FF"/>
    </g>
    <defs>
      <clipPath id="clip0_389_7465">
        <rect width="26" height="12" fill="white"/>
      </clipPath>
    </defs>
  </svg>
);

const LanguageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3M12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3M12 21C13.864 21 15.375 16.9706 15.375 12C15.375 7.02944 13.864 3 12 3M12 21C10.136 21 8.625 16.9706 8.625 12C8.625 7.02944 10.136 3 12 3M3 12.2812H21" strokeWidth="1.5" stroke="#222222"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_389_7494)">
      <path d="M7.98503 0.5C3.8512 0.5 0.5 3.8512 0.5 7.98503C0.5 11.4952 2.91677 14.4407 6.17695 15.2497V10.2725H4.63353V7.98503H6.17695V6.9994C6.17695 4.4518 7.32994 3.27096 9.83114 3.27096C10.3054 3.27096 11.1237 3.36407 11.4584 3.45689V5.53024C11.2817 5.51168 10.9749 5.5024 10.5937 5.5024C9.36647 5.5024 8.89222 5.96737 8.89222 7.17605V7.98503H11.3371L10.9171 10.2725H8.89222V15.4153C12.5985 14.9677 15.4704 11.812 15.4704 7.98503C15.4701 3.8512 12.1189 0.5 7.98503 0.5Z" fill="#222222"/>
    </g>
    <defs>
      <clipPath id="clip0_389_7494">
        <rect width="16" height="16" fill="white"/>
      </clipPath>
    </defs>
  </svg>
);

const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_389_7500)">
      <path d="M9.2306 6.84822L14.6918 0.5H13.3977L8.65571 6.01207L4.86831 0.5H0.5L6.22729 8.83522L0.5 15.4923H1.79421L6.80185 9.67137L10.8016 15.4923H15.1699L9.2306 6.84822ZM7.45801 8.90866L6.87771 8.07866L2.26053 1.47426H4.24835L7.97447 6.80422L8.55477 7.63422L13.3983 14.5623H11.4105L7.45801 8.90866Z" fill="#222222"/>
    </g>
    <defs>
      <clipPath id="clip0_389_7500">
        <rect width="16" height="16" fill="white"/>
      </clipPath>
    </defs>
  </svg>
);

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_389_7508)">
      <path d="M4.89381 0.552453C4.09581 0.590103 3.55086 0.717453 3.07446 0.904653C2.58141 1.0968 2.16351 1.35465 1.74771 1.77195C1.33191 2.18925 1.07586 2.60745 0.885062 3.10125C0.700412 3.5787 0.575312 4.1241 0.540062 4.92255C0.504812 5.721 0.497012 5.97765 0.500912 8.01435C0.504812 10.0511 0.513812 10.3064 0.552512 11.1065C0.590612 11.9043 0.717512 12.4491 0.904712 12.9257C1.09716 13.4187 1.35471 13.8365 1.77216 14.2524C2.18961 14.6684 2.60751 14.9238 3.10251 15.1149C3.57951 15.2993 4.12506 15.425 4.92336 15.4599C5.72166 15.4949 5.97861 15.503 8.01471 15.4991C10.0508 15.4952 10.3072 15.4862 11.1071 15.4482C11.9071 15.4103 12.449 15.2825 12.9257 15.0962C13.4188 14.9033 13.8368 14.6462 14.2525 14.2286C14.6681 13.811 14.924 13.3925 15.1147 12.8984C15.2995 12.4214 15.425 11.8758 15.4597 11.0781C15.4946 10.2776 15.5029 10.022 15.499 7.98555C15.4951 5.94915 15.4859 5.69385 15.448 4.89405C15.41 4.09425 15.283 3.5511 15.0959 3.07425C14.9032 2.5812 14.6459 2.16375 14.2286 1.7475C13.8113 1.33125 13.3925 1.0755 12.8986 0.885303C12.4213 0.700653 11.876 0.574803 11.0777 0.540303C10.2794 0.505803 10.0225 0.496953 7.98561 0.500853C5.94876 0.504753 5.69376 0.513453 4.89381 0.552453ZM4.98141 14.1107C4.25016 14.0789 3.85311 13.9574 3.58851 13.8557C3.23811 13.7207 2.98851 13.5575 2.72481 13.2963C2.46111 13.0352 2.29911 12.7847 2.16231 12.435C2.05956 12.1704 1.93581 11.7738 1.90161 11.0426C1.86441 10.2522 1.85661 10.0149 1.85226 8.01255C1.84791 6.0102 1.85556 5.7732 1.89021 4.98255C1.92141 4.2519 2.04366 3.8544 2.14521 3.58995C2.28021 3.2391 2.44281 2.98995 2.70456 2.7264C2.96631 2.46285 3.21606 2.30055 3.56601 2.16375C3.83031 2.06055 4.22691 1.93785 4.95786 1.90305C5.74881 1.86555 5.98581 1.85805 7.98786 1.8537C9.98991 1.84935 10.2275 1.85685 11.0188 1.89165C11.7494 1.92345 12.1471 2.0445 12.4112 2.14665C12.7618 2.28165 13.0112 2.4438 13.2748 2.706C13.5383 2.9682 13.7008 3.21705 13.8376 3.56775C13.9409 3.8313 14.0636 4.22775 14.0981 4.95915C14.1358 5.7501 14.1443 5.98725 14.1479 7.98915C14.1515 9.99105 14.1445 10.2288 14.1098 11.0192C14.0779 11.7504 13.9567 12.1476 13.8548 12.4125C13.7198 12.7628 13.5571 13.0125 13.2952 13.2759C13.0333 13.5393 12.7838 13.7016 12.4337 13.8384C12.1697 13.9415 11.7727 14.0645 11.0423 14.0993C10.2514 14.1365 10.0144 14.1443 8.01156 14.1486C6.00876 14.153 5.77236 14.1449 4.98141 14.1107ZM11.0956 3.9915C11.0962 4.35555 11.316 4.68337 11.6526 4.82209C11.9892 4.96082 12.3762 4.88312 12.6331 4.62523C12.8901 4.36734 12.9663 3.98006 12.8264 3.64399C12.6864 3.30793 12.3578 3.08928 11.9938 3.09C11.4968 3.091 11.0947 3.49456 11.0956 3.9915ZM4.14906 8.00745C4.15326 10.1345 5.88066 11.8548 8.00721 11.8508C10.1338 11.8467 11.8553 10.1195 11.8513 7.99245C11.8472 5.86545 10.1194 4.14465 7.99251 4.14885C5.86566 4.15305 4.14501 5.88075 4.14906 8.00745ZM5.49996 8.00475C5.49723 6.62402 6.61432 5.5025 7.99506 5.49976C9.37579 5.49703 10.4973 6.61412 10.5001 7.99486C10.5028 9.37559 9.3857 10.4971 8.00496 10.4999C7.34188 10.5012 6.70542 10.2391 6.23562 9.7712C5.76582 9.30326 5.50119 8.66783 5.49996 8.00475Z" fill="#222222"/>
    </g>
    <defs>
      <clipPath id="clip0_389_7508">
        <rect width="16" height="16" fill="white"/>
      </clipPath>
    </defs>
  </svg>
);

// Share icon SVG - matches Figma design (box with arrow pointing up)
function ShareIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 17V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 9L12 5L16 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Heart outline SVG for Save button
function HeartOutlineIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// Toast notification component
function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] bg-gray-900 text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in">
      {message}
    </div>
  );
}

// Full-screen image viewer
function ImageViewer({ images, currentIndex, onClose }: { images: string[]; currentIndex: number; onClose: () => void }) {
  const [index, setIndex] = useState(currentIndex);
  const [closing, setClosing] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right' | null>(null);
  const [animPhase, setAnimPhase] = useState<'start' | 'end'>('end');

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, []);

  const handleClose = () => {
    setClosing(true);
    setTimeout(onClose, 600);
  };

  const goNext = () => {
    if (transitioning) return;
    setTransitioning(true);
    setPrevIndex(index);
    setIndex((i) => (i + 1) % images.length);
    setSlideDirection('left');
    setAnimPhase('start');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnimPhase('end');
      });
    });
    setTimeout(() => {
      setPrevIndex(null);
      setSlideDirection(null);
      setTransitioning(false);
    }, 600);
  };

  const goPrev = () => {
    if (transitioning) return;
    setTransitioning(true);
    setPrevIndex(index);
    setIndex((i) => (i - 1 + images.length) % images.length);
    setSlideDirection('right');
    setAnimPhase('start');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnimPhase('end');
      });
    });
    setTimeout(() => {
      setPrevIndex(null);
      setSlideDirection(null);
      setTransitioning(false);
    }, 600);
  };

  const getPrevTransform = () => {
    if (!slideDirection) return 'translateX(0)';
    if (slideDirection === 'left') return 'translateX(-60px)';
    return 'translateX(60px)';
  };

  const getNextTransform = () => {
    if (!slideDirection) return 'translateX(0)';
    if (slideDirection === 'left') return 'translateX(60px)';
    return 'translateX(-60px)';
  };

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center ${closing ? 'ds-modal-overlay--out' : 'ds-modal-overlay--in'}`}
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(calc(var(--spacing) * 2.5))',
      }}
      onClick={handleClose}
    >
      <button
        className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white z-10"
        style={{ transition: 'background-color 600ms cubic-bezier(0.24, 0.99, 0.29, 1)' }}
        onClick={handleClose}
        aria-label="Close"
      >
        <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <button
        className="absolute left-6 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white z-10"
        style={{ transition: 'background-color 600ms cubic-bezier(0.24, 0.99, 0.29, 1)' }}
        onClick={(e) => { e.stopPropagation(); goPrev(); }}
        aria-label="Previous"
      >
        <ButtonIcon type="previous" size={24} className="[&_*]:stroke-white" />
      </button>

      {/* Previous image (fading out) */}
      {prevIndex !== null && (
        <img
          src={images[prevIndex]}
          alt={`View ${prevIndex + 1}`}
          className="object-contain absolute"
          style={{
            maxWidth: 'calc(90vw - 120px)',
            maxHeight: '90vh',
            transform: animPhase === 'start' ? 'translateX(0)' : getPrevTransform(),
            opacity: animPhase === 'start' ? 1 : 0,
            filter: animPhase === 'start' ? 'blur(0)' : 'blur(calc(var(--spacing) * 2.5))',
            transition: animPhase === 'end' ? 'transform 600ms cubic-bezier(0.24, 0.99, 0.29, 1), opacity 600ms cubic-bezier(0.24, 0.99, 0.29, 1), filter 600ms cubic-bezier(0.24, 0.99, 0.29, 1)' : 'none',
          }}
          onClick={(e) => e.stopPropagation()}
        />
      )}

      {/* Current image (fading in) */}
      <img
        src={images[index]}
        alt={`View ${index + 1}`}
        className="object-contain"
        style={{
          maxWidth: 'calc(90vw - 120px)',
          maxHeight: '90vh',
          transform: animPhase === 'start' ? getNextTransform() : 'translateX(0)',
          opacity: animPhase === 'start' ? 0 : 1,
          filter: animPhase === 'start' ? 'blur(calc(var(--spacing) * 2.5))' : 'blur(0)',
          transition: animPhase === 'end' ? 'transform 600ms cubic-bezier(0.24, 0.99, 0.29, 1), opacity 600ms cubic-bezier(0.24, 0.99, 0.29, 1), filter 600ms cubic-bezier(0.24, 0.99, 0.29, 1)' : 'none',
        }}
        onClick={(e) => e.stopPropagation()}
      />

      <button
        className="absolute right-6 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white z-10"
        style={{ transition: 'background-color 600ms cubic-bezier(0.24, 0.99, 0.29, 1)' }}
        onClick={(e) => { e.stopPropagation(); goNext(); }}
        aria-label="Next"
      >
        <ButtonIcon type="next" size={24} className="[&_*]:stroke-white" />
      </button>
      <div className="absolute bottom-6 text-white text-sm">
        {index + 1} / {images.length}
      </div>
    </div>
  );
}

// Sample stay data (would come from Page 1 navigation)
const sampleStay = {
  title: "Luxury Penthouse with Skyline View",
  subtitle: "Entire penthouse in San Francisco, California, United States",
  rooms: "3 bedrooms · 2 bathrooms · 4 beds",
  guests: "6 guests",
  rating: 4.95,
  reviews: 612,
  price: 450,
  host: {
    name: "Sarah",
    joined: "2018",
    responseRate: "100%",
    responseTime: "within an hour",
  },
  amenities: ["Wifi", "Kitchen", "Washer", "Dryer", "Air conditioning", "Heating", "TV", "Hair dryer"],
  images: [
    imageUrl("preview-1") || "/preview.avif",
    imageUrl("preview-2") || "/preview.avif",
    imageUrl("preview-3") || "/preview.avif",
    imageUrl("preview-4") || "/preview.avif",
    imageUrl("preview-5") || "/preview.avif",
  ],
};

export default function Detail({ fadeState = "in" }: { fadeState?: "in" | "out" }) {
  const [toast, setToast] = useState<string | null>(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);
  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const [descriptionClosing, setDescriptionClosing] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Trigger fade-in after mount
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const showToast = (message: string) => setToast(message);

  const openViewer = (index: number) => {
    setViewerIndex(index);
    setViewerOpen(true);
  };

  const closeDescription = () => {
    setDescriptionClosing(true);
    setTimeout(() => {
      setDescriptionOpen(false);
      setDescriptionClosing(false);
    }, 300);
  };

  // Reset scroll position when modal opens
  useEffect(() => {
    if (descriptionOpen) {
      const modalContent = document.querySelector('.ds-modal-content--in, .ds-modal-content--out');
      if (modalContent) {
        modalContent.scrollTop = 0;
      }
    }
  }, [descriptionOpen]);

  return (
    <div className="min-h-screen" style={{ fontFamily: '"SF Pro", system-ui, -apple-system, sans-serif', backgroundColor: 'var(--color-neutral-01)' }}>
      <style>{`
        @keyframes ds-modal-fade-in {
          from { opacity: 0; backdrop-filter: blur(0); }
          to { opacity: 1; backdrop-filter: blur(calc(var(--spacing) * 2.5)); }
        }
        @keyframes ds-modal-fade-out {
          from { opacity: 1; backdrop-filter: blur(calc(var(--spacing) * 2.5)); }
          to { opacity: 0; backdrop-filter: blur(0); }
        }
        @keyframes ds-modal-scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes ds-modal-scale-out {
          from { opacity: 1; transform: scale(1); }
          to { opacity: 0; transform: scale(0.95); }
        }
        .ds-modal-overlay--in {
          animation: ds-modal-fade-in 300ms cubic-bezier(0.24, 0.99, 0.29, 1) forwards;
        }
        .ds-modal-overlay--out {
          animation: ds-modal-fade-out 300ms cubic-bezier(0.24, 0.99, 0.29, 1) forwards;
        }
        .ds-modal-content--in {
          animation: ds-modal-scale-in 300ms cubic-bezier(0.24, 0.99, 0.29, 1) forwards;
        }
        .ds-modal-content--out {
          animation: ds-modal-scale-out 300ms cubic-bezier(0.24, 0.99, 0.29, 1) forwards;
        }
        .ds-modal-content--in > div:last-child::-webkit-scrollbar,
        .ds-modal-content--out > div:last-child::-webkit-scrollbar {
          width: 6px;
        }
        .ds-modal-content--in > div:last-child::-webkit-scrollbar-track,
        .ds-modal-content--out > div:last-child::-webkit-scrollbar-track {
          background: transparent;
          margin: 8px 0;
        }
        .ds-modal-content--in > div:last-child::-webkit-scrollbar-thumb,
        .ds-modal-content--out > div:last-child::-webkit-scrollbar-thumb {
          background: var(--color-border);
          border-radius: 3px;
        }
      `}</style>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-[32px] backdrop-saturate-[160%]">
        <NavBar variant="main" />
      </header>

      {/* Spacer for fixed header */}
      <div className="h-20"></div>

      {/* Content with Fade Effect */}
      <div
        style={{
          opacity: fadeState === "in" && mounted ? 1 : 0,
          transition: "opacity 600ms cubic-bezier(0.24, 0.99, 0.29, 1)",
        }}
      >

      {/* Hero Section */}
      <section className="flex justify-center py-8">
        <div className="w-full max-w-[1080px] lg:max-w-[1440px] px-6">
          {/* Title and Action Buttons */}
          <div className="flex items-center justify-between mb-4">
            <h1 className="mb-2" style={{ fontSize: 'var(--text-type-header-22pt-semibold)', fontWeight: 'var(--font-weight-type-header-22pt-semibold)', color: 'var(--color-text)' }}>{sampleStay.title}</h1>
            <div className="flex gap-4">
              <Button variant="secondary" onClick={() => showToast("Share link copied!")}>
                <div className="flex items-center justify-center w-5 h-5 rounded" style={{ padding: '1px' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M8.9375 11H7C5.89543 11 5 11.8954 5 13V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V13C19 11.8954 18.1046 11 17 11H15.0625" strokeWidth="1.5" strokeLinecap="square" stroke="#222222" />
                    <path d="M12 2.5L12 17.5" strokeWidth="1.5" strokeLinecap="round" stroke="#222222" />
                    <path d="M7 7L11.6465 2.35355C11.8417 2.15829 12.1583 2.15829 12.3536 2.35355L17 7" strokeWidth="1.5" strokeLinecap="square" stroke="#222222" />
                  </svg>
                </div>
                Share
              </Button>
              <Button variant="secondary" onClick={() => showToast("Saved to wishlist!")}>
                <div className="flex items-center justify-center w-5 h-5 rounded" style={{ padding: '1px' }}>
                  <HeartOutlineIcon />
                </div>
                Save
              </Button>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="relative overflow-hidden -mx-9 p-9" style={{ width: 'calc(100% + 72px)', borderRadius: 'calc(var(--spacing) * 7.5)', cornerShape: 'superellipse(1.6)' } as React.CSSProperties}>
            <div className="grid grid-cols-2 gap-4 p-0">
              {/* Left: 1 large square image */}
              <div
                className="aspect-square cursor-pointer overflow-hidden"
                style={{
                  borderRadius: 'calc(var(--spacing) * 7.5)',
                  cornerShape: 'superellipse(1.6)',
                  transition: 'transform 600ms cubic-bezier(0.24, 0.99, 0.29, 1), box-shadow 600ms cubic-bezier(0.24, 0.99, 0.29, 1)',
                } as React.CSSProperties}
                onClick={() => openViewer(0)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.03)';
                  e.currentTarget.style.boxShadow = '0 calc(var(--spacing) * 2.25) calc(var(--spacing) * 6) rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <img
                  src={sampleStay.images[0]}
                  alt="Main view"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Right: 4 square images in 2x2 grid */}
              <div className="grid grid-cols-2 grid-rows-2 gap-4">
                {sampleStay.images.slice(1, 5).map((img, i) => (
                  <div
                    key={i}
                    className="aspect-square cursor-pointer overflow-hidden relative"
                    style={{
                      borderRadius: 'calc(var(--spacing) * 7.5)',
                      cornerShape: 'superellipse(1.6)',
                      transition: 'transform 600ms cubic-bezier(0.24, 0.99, 0.29, 1), box-shadow 600ms cubic-bezier(0.24, 0.99, 0.29, 1)',
                    } as React.CSSProperties}
                    onClick={() => openViewer(i + 1)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.03)';
                      e.currentTarget.style.boxShadow = '0 calc(var(--spacing) * 2.25) calc(var(--spacing) * 6) rgba(0,0,0,0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <img
                      src={img}
                      alt={`View ${i + 2}`}
                      className="w-full h-full object-cover"
                    />
                    {i === 3 && (
                      <button
                        className="absolute bottom-3 right-3 flex items-center gap-2 pl-2.5 pr-3.5 py-2.5 text-sm font-medium cursor-pointer leading-none"
                        style={{
                          background: 'rgba(34, 34, 34, 0.45)',
                          backdropFilter: 'blur(calc(var(--spacing) * 2)) saturate(160%)',
                          borderRadius: 'calc(var(--spacing) * 7.5)',
                          cornerShape: 'superellipse(1.6)',
                          border: 'none',
                          color: 'white',
                          transition: 'transform 600ms cubic-bezier(0.24, 0.99, 0.29, 1), box-shadow 600ms cubic-bezier(0.24, 0.99, 0.29, 1)',
                        } as React.CSSProperties}
                        onMouseEnter={(e) => {
                          e.stopPropagation();
                          e.currentTarget.style.transform = 'scale(1.03)';
                          e.currentTarget.style.boxShadow = `0 calc(var(--spacing) * 1) calc(var(--spacing) * 0.5) color-mix(in srgb, var(--color-shade-02) 4%, transparent)`;
                        }}
                        onMouseLeave={(e) => {
                          e.stopPropagation();
                          e.currentTarget.style.transform = 'scale(1)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          openViewer(0);
                        }}
                        aria-label="View all photos"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="flex-shrink-0">
                          <rect x="1" y="1" width="6" height="6" rx="1" stroke="white" strokeWidth="1.5"/>
                          <rect x="9" y="1" width="6" height="6" rx="1" stroke="white" strokeWidth="1.5"/>
                          <rect x="1" y="9" width="6" height="6" rx="1" stroke="white" strokeWidth="1.5"/>
                          <rect x="9" y="9" width="6" height="6" rx="1" stroke="white" strokeWidth="1.5"/>
                        </svg>
                        <span className="flex items-center">View All</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stay Info Section - 2 Columns */}
      <section className="flex justify-center py-8">
        <div className="w-full max-w-[1080px] lg:max-w-[1440px] px-6">
          <div className="grid grid-cols-5 gap-8">
            {/* Left Column: Info (3/5 width) */}
            <div className="col-span-3 space-y-4">
              {/* Subtitle */}
              <div>
                <p className="mb-2" style={{ fontSize: 'var(--text-type-body-copy-18pt-semibold)', fontWeight: 'var(--font-weight-type-body-copy-18pt-semibold)', color: 'var(--color-text)' }}>{sampleStay.subtitle}</p>
                <p className="mb-2" style={{ fontSize: 'var(--text-type-body-copy-16pt-regular)', color: 'var(--color-text-secondary)' }}>{sampleStay.rooms}</p>
                <p className="mb-2" style={{ fontSize: 'var(--text-type-body-copy-16pt-regular)', color: 'var(--color-text-secondary)' }}>{sampleStay.guests}</p>
              </div>

              {/* GuestFavourite */}
              <div>
                <GuestFavourite
                  rating={sampleStay.rating}
                  reviews={sampleStay.reviews}
                  description="One of the most loved homes on Airbnb, according to guests"
                />
              </div>

              {/* Summaries - New Layout */}
              <div className="pt-6">
                {/* Top 10% of homes */}
                <div className="flex gap-4 mb-6">
                  <div className="flex-shrink-0 w-11 h-11 flex items-center justify-center">
                    <AboutIcon type="medal" size={32} />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold mb-1">Top 10% of homes</h4>
                    <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>This home is highly ranked based on ratings, reviews, and reliability from hosts like you.</p>
                  </div>
                </div>

                {/* Near Anmok Beach */}
                <div className="flex gap-4 mb-6">
                  <div className="flex-shrink-0 w-11 h-11 flex items-center justify-center">
                    <AboutIcon type="location" size={32} />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold mb-1">Near Anmok Beach</h4>
                    <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>Anmok Beach is about an 8-min walk away, with the city center just a short drive.</p>
                  </div>
                </div>

                {/* Roomy home with a full kitchen */}
                <div className="flex gap-4 mb-6">
                  <div className="flex-shrink-0 w-11 h-11 flex items-center justify-center">
                    <AboutIcon type="kitchen" size={32} />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold mb-1">Roomy home with a full kitchen</h4>
                    <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>A roomy private home with a full kitchen gives you space to cook and relax.</p>
                  </div>
                </div>

                {/* Guests praise the cleanliness */}
                <div className="flex gap-4 mb-6">
                  <div className="flex-shrink-0 w-11 h-11 flex items-center justify-center">
                    <AboutIcon type="comments" size={32} />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold mb-1">Guests praise the cleanliness</h4>
                    <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>Guests repeatedly praise the spotless rooms and thoughtful touches throughout.</p>
                  </div>
                </div>

                {/* Learn more about summaries */}
                <div className="flex gap-4 mt-8" style={{ color: 'var(--color-text-secondary)' }}>
                  <div className="flex-shrink-0 w-11 h-11 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                      <text x="8" y="11" textAnchor="middle" fontSize="10" fill="currentColor">i</text>
                    </svg>
                  </div>
                  <div className="flex items-center">
                    <a href="#" className="text-sm underline">Learn more about summaries</a>
                  </div>
                </div>
              </div>

              {/* What this place offers - Original Layout */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold mb-6">What this place offers</h3>
                <div className="grid grid-cols-2 gap-4">
                  {sampleStay.amenities.map((amenity, i) => {
                    const iconMap: Record<string, AboutIconType> = {
                      "Wifi": "comments",
                      "Kitchen": "kitchen",
                      "Washer": "kitchen",
                      "Dryer": "kitchen",
                      "Air conditioning": "kitchen",
                      "Heating": "kitchen",
                      "TV": "comments",
                      "Hair dryer": "kitchen",
                    };
                    return (
                      <div key={i} className="flex items-center gap-4">
                        <AboutIcon type={iconMap[amenity] || "medal"} size={24} />
                        <span className="text-base" style={{ color: 'var(--color-text-secondary)' }}>{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Host Info */}
              <div className="border-t border-gray-200 pt-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-200">
                      <img src={sampleStay.images[0]} alt={sampleStay.host.name} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Hosted by {sampleStay.host.name}</h3>
                    <p className="text-base" style={{ color: 'var(--color-text-secondary)' }}>Superhost · {sampleStay.host.joined} years hosting</p>
                  </div>
                </div>
              </div>

              {/* Host Description */}
              <div className="pt-6">
                {/* Translation notice card */}
                <div
                  className="flex items-center justify-between px-6 py-3 mb-6"
                  style={{
                    borderRadius: 'var(--radius-lg)',
                    background: 'var(--color-neutral-02)',
                  }}
                >
                  <p className="text-base font-semibold" style={{ color: 'var(--color-text)' }}>Some info has been automatically translated.</p>
                  <a href="#" className="text-base font-normal underline" style={{ color: 'var(--color-text)' }}>Show original</a>
                </div>

                {/* Description text */}
                <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--color-text)' }}>
                  Inbyulgram | @stay_2572 This is 'stay 2572', located in a quiet neighborhood near Anmok Beach. The space offers a cozy atmosphere with modern amenities, perfect for a relaxing getaway. Enjoy the fully equipped kitchen, comfortable bedrooms, and a lovely garden area. The location is ideal for exploring the local area, with easy access to beaches, cafes, and restaurants. We welcome guests from all over the world and look forward to hosting you!
                </p>

                {/* Show more button */}
                <Button variant="secondary" size="small" onClick={() => setDescriptionOpen(true)}>
                  Show more
                </Button>
              </div>

              {/* Where you'll sleep */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold mb-6">Where you'll sleep</h3>
                <div className="flex gap-4">
                  <Card
                    cardType="sleep"
                    title="Bedroom 1"
                    subtitle="1 queen bed"
                    showPreview={true}
                    previewImage={imageUrl("bedroom-1") || sampleStay.images[0]}
                  />
                  <Card
                    cardType="sleep"
                    title="Bedroom 2"
                    subtitle="1 sofa bed"
                    showPreview={true}
                    previewImage={imageUrl("bedroom-2") || sampleStay.images[1]}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Reservation Card (2/5 width) */}
            <div className="col-span-2 flex justify-end items-start">
              <Card
                cardType="reservation"
                title={sampleStay.title}
                price={`$${sampleStay.price}`}
                priceUnit="night"
                rating={sampleStay.rating}
                reviews={sampleStay.reviews}
                dates="2/6/2023/2/11/2023"
                subtitle="1 guest"
                lineItems={[
                  { label: `$${sampleStay.price} x 5 nights`, amount: `$${sampleStay.price * 5}` },
                  { label: "Cleaning fee", amount: "$120" },
                  { label: "Airbnb service fee", amount: "$85" },
                ]}
                totalLabel="Total"
                totalAmount={`$${sampleStay.price * 5 + 120 + 85}`}
                onReserve={() => showToast("Thanks! This is a demo — no booking was made.")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-[280px] border-t border-gray-200 bg-white mt-16">
        {/* Inspiration Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-medium mb-6">Inspiration for future getaways</h2>

          {/* Tab Navigation using Chips */}
          <div className="flex gap-3 mb-8 border-b border-gray-200 pb-4">
            {["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"].map((tab) => (
              <Chips key={tab} selected={tab === "Popular"}>
                {tab}
              </Chips>
            ))}
          </div>

          {/* Location Grid */}
          <div className="grid grid-cols-6 gap-x-8 gap-y-6">
            {[
              { city: "Washington", type: "Apartment rentals" },
              { city: "West Palm Beach", type: "Cottage rentals" },
              { city: "Savannah", type: "Villa rentals" },
              { city: "Manhattan", type: "Vacation rentals" },
              { city: "Kansas City", type: "Apartment rentals" },
              { city: "Destin", type: "House rentals" },
              { city: "Amsterdam", type: "Cabin rentals" },
              { city: "St. Petersburg", type: "Vacation rentals" },
              { city: "Las Vegas", type: "House rentals" },
              { city: "Cartagena", type: "Villa rentals" },
              { city: "Milan", type: "Condo rentals" },
              { city: "Pocono Mountains", type: "Monthly Rentals" },
              { city: "Sacramento", type: "Apartment rentals" },
              { city: "Jersey City", type: "House rentals" },
              { city: "Broken Bow", type: "Cottage rentals" },
              { city: "Osaka", type: "House rentals" },
              { city: "Sarasota", type: "House rentals" },
            ].map((location, i) => (
              <div key={i} className="cursor-pointer hover:underline">
                <p className="font-medium text-sm">{location.city}</p>
                <p className="text-sm text-gray-500">{location.type}</p>
              </div>
            ))}
            <div className="cursor-pointer hover:underline">
              <p className="font-medium text-sm">Show more ∨</p>
            </div>
          </div>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-3 gap-12 mb-12">
          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="cursor-pointer hover:underline">Help Center</li>
              <li className="cursor-pointer hover:underline">Get help with a safety issue</li>
              <li className="cursor-pointer hover:underline">AirCover</li>
              <li className="cursor-pointer hover:underline">Travel insurance</li>
              <li className="cursor-pointer hover:underline">Anti-discrimination</li>
              <li className="cursor-pointer hover:underline">Disability support</li>
              <li className="cursor-pointer hover:underline">Cancellation options</li>
              <li className="cursor-pointer hover:underline">Report neighborhood concern</li>
            </ul>
          </div>

          {/* Hosting */}
          <div>
            <h3 className="font-semibold mb-4">Hosting</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="cursor-pointer hover:underline">Airbnb your home</li>
              <li className="cursor-pointer hover:underline">Airbnb your hotel</li>
              <li className="cursor-pointer hover:underline">Airbnb your experience</li>
              <li className="cursor-pointer hover:underline">Airbnb your service</li>
              <li className="cursor-pointer hover:underline">AirCover for Hosts</li>
              <li className="cursor-pointer hover:underline">Earnings Protection</li>
              <li className="cursor-pointer hover:underline">Hosting resources</li>
              <li className="cursor-pointer hover:underline">Community Center</li>
              <li className="cursor-pointer hover:underline">Hosting responsibly</li>
              <li className="cursor-pointer hover:underline">Airbnb-friendly apartments</li>
              <li className="cursor-pointer hover:underline">Join a free hosting class</li>
              <li className="cursor-pointer hover:underline">Find a co-host</li>
              <li className="cursor-pointer hover:underline">Refer a host</li>
            </ul>
          </div>

          {/* Airbnb */}
          <div>
            <h3 className="font-semibold mb-4">Airbnb</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="cursor-pointer hover:underline">2026 Summer Release</li>
              <li className="cursor-pointer hover:underline">Newsroom</li>
              <li className="cursor-pointer hover:underline">Careers</li>
              <li className="cursor-pointer hover:underline">Investors</li>
              <li className="cursor-pointer hover:underline">Gift cards</li>
              <li className="cursor-pointer hover:underline">Airbnb.org emergency stays</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex items-center justify-between pt-8 border-t border-gray-200">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>© 2026 Airbnb, Inc.</span>
            <span>·</span>
            <span className="cursor-pointer hover:underline">Privacy</span>
            <span>·</span>
            <span className="cursor-pointer hover:underline">Terms</span>
            <span>·</span>
            <span className="cursor-pointer hover:underline flex items-center gap-1">Your Privacy Choices <PrivacyIcon /></span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 cursor-pointer hover:underline">
              <LanguageIcon />
              <span className="text-sm">English (US)</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer hover:underline">
              <span className="text-sm">₩</span>
              <span className="text-sm">KRW</span>
            </div>
            <div className="flex gap-3">
              <span className="cursor-pointer hover:opacity-70"><FacebookIcon /></span>
              <span className="cursor-pointer hover:opacity-70"><TwitterIcon /></span>
              <span className="cursor-pointer hover:opacity-70"><InstagramIcon /></span>
            </div>
          </div>
        </div>
      </footer>
      </div>

      {/* Toast Notification */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* Image Viewer */}
      {viewerOpen && (
        <ImageViewer
          images={sampleStay.images}
          currentIndex={viewerIndex}
          onClose={() => setViewerOpen(false)}
        />
      )}

      {/* Description Modal */}
      {descriptionOpen && (
        <div
          className={`fixed inset-0 z-[200] flex items-center justify-center ${descriptionClosing ? 'ds-modal-overlay--out' : 'ds-modal-overlay--in'}`}
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(calc(var(--spacing) * 2.5))',
          }}
          onClick={closeDescription}
        >
          <div
            className={`relative max-w-2xl w-full mx-4 flex flex-col ${descriptionClosing ? 'ds-modal-content--out' : 'ds-modal-content--in'}`}
            style={{
              backgroundColor: 'var(--color-bg)',
              borderRadius: 'calc(var(--spacing) * 7.5)',
              cornerShape: 'superellipse(1.6)',
              maxHeight: '80vh',
              overflow: 'hidden',
            } as React.CSSProperties}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200" style={{ backgroundColor: 'var(--color-bg)' }}>
              <h3 className="text-lg font-semibold">About</h3>
              <button
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                onClick={closeDescription}
                aria-label="Close"
              >
                <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Main Text Layer - Scrollable */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="text-base leading-[22px]" style={{ color: 'var(--color-text)' }}>
              <p className="mb-3">Inbyulgram | @stay_2572</p>
              <p className="mb-3">This is' stay 2572 ', located on the way to Anmok Coffee Street.</p>
              <p className="mb-3">We will try to provide a complete 'rest' for our guests.</p>
              <p className="mb-3">Stay 2572 provides a 40-pyeong space used by the host as a private house.</p>
              <p className="mb-3">(This is for 4 people)</p>
              <p className="mb-3 font-semibold">[Check-in and check-out time]</p>
              <p className="mb-3">- Check-in: 15:00/Check-out: 11:00 (The check-in and check-out times are the promise of the host and the guest)</p>
              <p className="mb-3">- Early check-in and late check-out are not possible because it takes a lot of time to clean the accommodation. Thank you for your understanding.</p>
              <p className="mb-3 font-semibold">[Guest spaces/facilities]</p>
              <p className="mb-3">- Internet TV, free Wi-Fi, Netflix (host account available)</p>
              <p className="mb-3">- Self-catering kitchen facilities (induction, microwave, water purifier, plates, utensils, etc.)</p>
              <p className="mb-3">- Washing machine, dryer machine (contact host)</p>
              <p className="mb-3">- Air conditioner, toilet heater, hair dryer, curling iron</p>
              <p className="mb-3">- Shampoo, conditioner, body wash, toothpaste, towel, etc.</p>
              <p className="mb-3">- Various board games</p>
              <p className="mb-3">- LG Stanbymi TV in the bedroom</p>
              <p className="mb-3 font-medium">The space</p>
              <p className="mb-3">+ Guests can use the 'Diamond Karaoke' on the 1st basement floor of the accommodation at a 50% discount (1 hour rate only/excluding drinks).</p>
              <p className="mb-3 font-medium">Guest access</p>
              <p className="mb-3">All of the 3rd floor private space</p>
              <p className="mb-3 font-medium">Other things to note</p>
              <p className="mb-3">+ STAY 2572 is a guest accommodation where the host lives and manages. The host lives in the building, so please feel free to contact us if you have any inconvenience.</p>
              <p className="mb-3">+ As the space where the host lives, we have provided good appliances, furniture, and bedding. Please use it cleanly so that visitors can stay comfortably.</p>
              <p className="mb-3">+ In particular, the walls of the accommodation are painted with eco-friendly paint, so they are easily discolored even with a slight collision. Please be careful as you are responsible for reimbursement in case of contamination.</p>
              <p className="mb-3">+ Due to the structure of the accommodation, soundproofing between bedrooms is not good, so please understand this.</p>
              <p className="mb-3">+ It is difficult to enter with pets. Thank you for your understanding.</p>
              <p className="mb-3">+ If the bathroom is cold, you can operate the warm air blower in the bathroom, and the host will guide you directly when you enter the room. (Winter)</p>
              <p className="mb-3">+ If you need to use a dishwasher/washing machine, please contact the host.</p>
              <p className="mb-3">+ You can cook food in the kitchen, but please avoid foods with a lot of smell or smoke (pork barbecue, etc.) as much as possible.</p>
              <p className="mb-3">+ Late check-out is not possible. Please observe the check-out time for the next guest.</p>
              <p className="mb-3">+ This accommodation is a space for guests and is not used as a shooting location for commercial purposes. Reservations for commercial purposes (broadcasting/movies/YouTube, etc.) are not allowed.</p>
              <p className="mb-3">+ This accommodation is located on the 3rd floor and there is no elevator. Please note that it may be inconvenient for the elderly or guests with a lot of luggage.</p>
              <p className="mb-3">+ The props/supplies provided in STAY 2572 are items that the host lives and uses directly. Please note that you are responsible for reimbursement/recovery in the event of theft/damage.</p>
              <p className="mb-3 font-medium">Registration details</p>
              <p className="mb-3">Region of Issuance: 강원도, 강릉시</p>
              <p className="mb-3">Licence Type: 외국인관광도시민박업</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import NavBar from "@/components/NavBar";
import { ServiceTab } from "@/components/ServiceTab/ServiceTab";
import { Chips } from "@/components/Chips/Chips";
import { Card } from "@/components/Card/Card";
import { Callouts } from "@/components/Callouts/Callouts";
import { useState, useEffect, useRef } from "react";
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

// Mock data for recent bookings
const recentBookings = [
  { title: "Tiny House", dates: "Oct 23-28", status: "CANCELED", reason: "Host unavailable", referenceCode: "XMPQKAPZ6D", image: "preview-1" },
  { title: "Beach House", dates: "Nov 5-10", status: "CONFIRMED", reason: "", referenceCode: "BCDHSE2024", image: "preview-2" },
  { title: "Mountain Cabin", dates: "Dec 12-15", status: "CANCELED", reason: "Weather conditions", referenceCode: "MTCABN2024", image: "preview-3" },
  { title: "City Loft", dates: "Jan 3-7", status: "CONFIRMED", reason: "", referenceCode: "CTYLOFT25", image: "preview-4" },
  { title: "Lake Cottage", dates: "Feb 14-18", status: "CANCELED", reason: "Guest canceled", referenceCode: "LKCTG2025", image: "preview-5" },
  { title: "Desert Villa", dates: "Mar 20-25", status: "CONFIRMED", reason: "", referenceCode: "DSRTVLA25", image: "preview-6" },
  { title: "Forest Retreat", dates: "Apr 10-15", status: "CANCELED", reason: "Maintenance issue", referenceCode: "FRTRT2025", image: "preview-7" },
  { title: "Ocean View", dates: "May 5-12", status: "CONFIRMED", reason: "", referenceCode: "OCNVW2025", image: "preview-8" },
];

// Mock data for stay cards - Ordered: Both → Superhost → Discount → Normal
const stayCards = [
  // Both Superhost + Discount (4 cards)
  {
    type: "discount" as const,
    title: "Private room in San Francisco",
    subtitle: "Private Room & Balcony-Connected...",
    details: "1 queen bed",
    price: "$200",
    originalPrice: "$289",
    rating: 4.91,
    reviews: 484,
    isSuperhost: true,
  },
  {
    type: "discount" as const,
    title: "Luxury Penthouse",
    subtitle: "Downtown Skyline View...",
    details: "2 king beds",
    price: "$450",
    originalPrice: "$650",
    rating: 4.95,
    reviews: 612,
    isSuperhost: true,
  },
  {
    type: "discount" as const,
    title: "Beachfront Villa",
    subtitle: "Ocean Access & Pool...",
    details: "3 queen beds",
    price: "$380",
    originalPrice: "$520",
    rating: 4.88,
    reviews: 398,
    isSuperhost: true,
  },
  {
    type: "discount" as const,
    title: "Mountain Lodge",
    subtitle: "Ski-in Ski-out Access...",
    details: "2 queen beds",
    price: "$320",
    originalPrice: "$480",
    rating: 4.92,
    reviews: 521,
    isSuperhost: true,
  },

  // Superhost only (8 cards)
  {
    type: "default" as const,
    title: "Beach House",
    subtitle: "Malibu, California",
    dates: "Dec 20-25",
    price: "$350",
    rating: 4.8,
    isSuperhost: true,
  },
  {
    type: "default" as const,
    title: "City Loft",
    subtitle: "New York, NY",
    dates: "Feb 14-18",
    price: "$425",
    rating: 4.7,
    isSuperhost: true,
  },
  {
    type: "default" as const,
    title: "Lake Cottage",
    subtitle: "Lake Tahoe, Nevada",
    dates: "Mar 10-15",
    price: "$320",
    rating: 4.85,
    isSuperhost: true,
  },
  {
    type: "default" as const,
    title: "Forest Retreat",
    subtitle: "Portland, Oregon",
    dates: "May 12-17",
    price: "$290",
    rating: 4.92,
    isSuperhost: true,
  },
  {
    type: "default" as const,
    title: "Ocean View",
    subtitle: "Miami Beach, FL",
    dates: "Jun 8-13",
    price: "$450",
    rating: 4.88,
    isSuperhost: true,
  },
  {
    type: "default" as const,
    title: "Countryside Farm",
    subtitle: "Vermont",
    dates: "Aug 15-20",
    price: "$260",
    rating: 4.95,
    isSuperhost: true,
  },
  {
    type: "default" as const,
    title: "Cliffside Villa",
    subtitle: "Big Sur, CA",
    dates: "Feb 22-27",
    price: "$520",
    rating: 4.93,
    isSuperhost: true,
  },
  {
    type: "default" as const,
    title: "Vineyard Estate",
    subtitle: "Sonoma, CA",
    dates: "Feb 10-15",
    price: "$540",
    rating: 4.94,
    isSuperhost: true,
  },

  // Discount only (8 cards)
  {
    type: "discount" as const,
    title: "Desert Villa",
    subtitle: "Palm Springs, CA",
    details: "1 king bed",
    price: "$280",
    originalPrice: "$380",
    rating: 4.75,
    reviews: 287,
  },
  {
    type: "discount" as const,
    title: "Urban Apartment",
    subtitle: "Chicago, IL",
    details: "Studio",
    price: "$210",
    originalPrice: "$310",
    rating: 4.65,
    reviews: 198,
  },
  {
    type: "discount" as const,
    title: "Ski Chalet",
    subtitle: "Park City, Utah",
    details: "2 queen beds",
    price: "$380",
    originalPrice: "$480",
    rating: 4.82,
    reviews: 342,
  },
  {
    type: "discount" as const,
    title: "Tropical Bungalow",
    subtitle: "Key West, FL",
    details: "1 queen bed",
    price: "$295",
    originalPrice: "$395",
    rating: 4.78,
    reviews: 256,
  },
  {
    type: "discount" as const,
    title: "Historic Townhouse",
    subtitle: "Boston, MA",
    details: "2 beds",
    price: "$240",
    originalPrice: "$340",
    rating: 4.71,
    reviews: 189,
  },
  {
    type: "discount" as const,
    title: "Penthouse Suite",
    subtitle: "Las Vegas, NV",
    details: "1 king bed",
    price: "$480",
    originalPrice: "$580",
    rating: 4.81,
    reviews: 412,
  },
  {
    type: "discount" as const,
    title: "Waterfront Home",
    subtitle: "San Diego, CA",
    details: "3 beds",
    price: "$310",
    originalPrice: "$410",
    rating: 4.89,
    reviews: 378,
  },
  {
    type: "discount" as const,
    title: "Beachfront Condo",
    subtitle: "Honolulu, HI",
    details: "2 queen beds",
    price: "$395",
    originalPrice: "$495",
    rating: 4.91,
    reviews: 445,
  },

  // Normal cards (20 cards)
  {
    type: "default" as const,
    title: "Mountain Cabin",
    subtitle: "Aspen, Colorado",
    dates: "Jan 5-10",
    price: "$275",
    rating: 4.9,
  },
  {
    type: "default" as const,
    title: "Modern Studio",
    subtitle: "Seattle, WA",
    dates: "Dec 1-6",
    price: "$285",
    rating: 4.68,
  },
  {
    type: "default" as const,
    title: "Riverside Cabin",
    subtitle: "Austin, TX",
    dates: "Jan 18-23",
    price: "$305",
    rating: 4.86,
  },
  {
    type: "default" as const,
    title: "Garden Cottage",
    subtitle: "Savannah, GA",
    dates: "Mar 15-20",
    price: "$275",
    rating: 4.74,
  },
  {
    type: "default" as const,
    title: "Cozy Inn",
    subtitle: "Nashville, TN",
    dates: "May 8-13",
    price: "$245",
    rating: 4.67,
  },
  {
    type: "default" as const,
    title: "Mountain Lodge",
    subtitle: "Denver, CO",
    dates: "Jul 10-15",
    price: "$365",
    rating: 4.76,
  },
  {
    type: "default" as const,
    title: "Rustic Barn",
    subtitle: "Napa Valley, CA",
    dates: "Sep 5-10",
    price: "$330",
    rating: 4.72,
  },
  {
    type: "default" as const,
    title: "Treehouse",
    subtitle: "Atlanta, GA",
    dates: "Nov 8-13",
    price: "$295",
    rating: 4.84,
  },
  {
    type: "default" as const,
    title: "Desert Oasis",
    subtitle: "Sedona, AZ",
    dates: "Dec 12-17",
    price: "$375",
    rating: 4.79,
  },
  {
    type: "default" as const,
    title: "Harbor View",
    subtitle: "Baltimore, MD",
    dates: "Jan 25-30",
    price: "$315",
    rating: 4.73,
  },
  {
    type: "default" as const,
    title: "City Center Flat",
    subtitle: "Philadelphia, PA",
    dates: "Mar 22-27",
    price: "$280",
    rating: 4.66,
  },
  {
    type: "default" as const,
    title: "Lakeside Lodge",
    subtitle: "Minneapolis, MN",
    dates: "Apr 12-17",
    price: "$325",
    rating: 4.81,
  },
  {
    type: "default" as const,
    title: "Coastal Cottage",
    subtitle: "Cape Cod, MA",
    dates: "May 20-25",
    price: "$385",
    rating: 4.87,
  },
  {
    type: "default" as const,
    title: "Alpine Chalet",
    subtitle: "Jackson Hole, WY",
    dates: "Jun 5-10",
    price: "$465",
    rating: 4.90,
  },
  {
    type: "default" as const,
    title: "Tropical Paradise",
    subtitle: "Maui, HI",
    dates: "Jul 18-23",
    price: "$510",
    rating: 4.92,
  },
  {
    type: "default" as const,
    title: "Historic Mansion",
    subtitle: "Charleston, SC",
    dates: "Aug 8-13",
    price: "$420",
    rating: 4.77,
  },
  {
    type: "default" as const,
    title: "Modern Loft",
    subtitle: "San Francisco, CA",
    dates: "Sep 20-25",
    price: "$390",
    rating: 4.83,
  },
  {
    type: "default" as const,
    title: "Countryside Villa",
    subtitle: "Tuscany, Italy",
    dates: "Oct 10-15",
    price: "$575",
    rating: 4.95,
  },
  {
    type: "default" as const,
    title: "Beach Bungalow",
    subtitle: "Tulum, Mexico",
    dates: "Nov 22-27",
    price: "$355",
    rating: 4.86,
  },
  {
    type: "default" as const,
    title: "Skyline Apartment",
    subtitle: "Dubai, UAE",
    dates: "Dec 15-20",
    price: "$620",
    rating: 4.88,
  },
];

export default function Home({ fadeState = "in" }: { fadeState?: "in" | "out" }) {
  const [isAtTop, setIsAtTop] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState("Hotel");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mounted, setMounted] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Trigger fade-in after mount
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Check if at top (within 50px)
      setIsAtTop(currentScrollY < 50);
      
      // Calculate scroll progress for search bar swap
      // Transition happens when Top NavBar (fixed at top) reaches middle of Hero section
      if (heroRef.current) {
        const heroRect = heroRef.current.getBoundingClientRect();
        const heroHeight = heroRect.height;
        const heroMiddle = heroHeight / 2;
        // Progress: 0 when NavBar is above hero middle, 1 when NavBar is at/below hero middle
        // NavBar is fixed at top (y=0), so we check when hero middle passes y=0
        const progress = Math.max(0, Math.min(1, -heroRect.top / heroMiddle));
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ fontFamily: '"SF Pro", system-ui, -apple-system, sans-serif', margin: 0, padding: 0, backgroundColor: 'var(--color-neutral-01)' }}>
      {/* Header - Fixed at top */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isAtTop ? "bg-transparent" : "bg-white/70 backdrop-blur-[32px] backdrop-saturate-[160%]"}`}>
        <NavBar variant="main" hideSearch={scrollProgress < 0.9} />
      </div>

      {/* No spacer - NavBar overlays content */}

      {/* Content with Fade Effect */}
      <div
        style={{
          opacity: fadeState === "in" && mounted ? 1 : 0,
          transition: "opacity 600ms cubic-bezier(0.24, 0.99, 0.29, 1)",
        }}
      >
      {/* Hero Section */}
      <section ref={heroRef} className="relative py-16 px-6 min-h-[600px] flex items-center justify-center bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${imageUrl("start-your-trip-with-airbnb")})` }}>
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-12 w-full">
          {/* Row 1: Title */}
          <div className="flex items-center justify-center">
            <h1 className="text-5xl font-bold text-white text-center drop-shadow-lg">
              Start Your Trip with Airbnb.
            </h1>
          </div>

          {/* Row 2: Service Tabs */}
          <div className="flex items-center justify-center">
            <div className="flex gap-10">
              {(["all", "homes", "hotels", "experiences", "services"] as const).map((type) => (
                <ServiceTab key={type} iconType={type} label={type.charAt(0).toUpperCase() + type.slice(1)} />
              ))}
            </div>
          </div>

          {/* Row 3: Search Bar */}
          <div 
            className="flex items-center justify-center transition-all duration-[600ms]"
            style={{ 
              opacity: scrollProgress < 0.9 ? 1 : 0,
              transform: `scale(${scrollProgress < 0.9 ? 1 : 0.9})`,
              transitionTimingFunction: 'cubic-bezier(0.24, 0.99, 0.29, 1)'
            }}
          >
            <NavBar variant="expanded" hidden={scrollProgress > 0.9} />
          </div>
        </div>
      </section>

      {/* Stay List Section */}
      <section className="py-16">
        <div className="flex flex-col gap-16">
          {/* Recent Bookings */}
          <div className="w-full">
            <div className="flex items-center justify-between mb-2 px-[280px]">
              <h2 className="text-2xl font-semibold">Recents</h2>
              {/* Navigation Buttons */}
              <div className="flex gap-4">
                <button
                  className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-100 shadow-[0_6px_16px_rgba(0,0,0,0.12)]"
                  onClick={() => {
                    const container = document.getElementById('recents-scroll');
                    if (container) container.scrollBy({ left: -380, behavior: 'smooth' });
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
                <button
                  className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-100 shadow-[0_6px_16px_rgba(0,0,0,0.12)]"
                  onClick={() => {
                    const container = document.getElementById('recents-scroll');
                    if (container) container.scrollBy({ left: 380, behavior: 'smooth' });
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>
            </div>
            <div
              id="recents-scroll"
              className="flex gap-4 py-8 overflow-x-scroll scroll-smooth pl-[268px] -mr-[280px]"
              style={{ scrollbarWidth: 'none' }}
            >
              <div className="shrink-0" style={{ width: '0px' }}></div>
              {recentBookings.map((booking, i) => (
                <div key={i} className="shrink-0" style={{ width: '361px' }}>
                  <Callouts
                    calloutType="cancelation"
                    title={booking.title}
                    status={booking.status}
                    statusLabel={booking.dates}
                    reason={booking.reason}
                    reservationCode={`Ref. ${booking.referenceCode}`}
                    showPreview={true}
                    previewImage={imageUrl(booking.image) || "/preview.avif"}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Nearby Stays */}
          <div className="w-full px-[280px]">
            <h2 className="text-2xl font-semibold mb-4">Booking Stays Nearby</h2>
            
            <div className="flex gap-3">
              {["Hotel", "Motel", "Guesthouse", "Resort"].map((filter) => (
                <Chips
                  key={filter}
                  selected={selectedFilter === filter}
                  onClick={() => setSelectedFilter(filter)}
                >
                  {filter}
                </Chips>
              ))}
            </div>

            <div className="flex flex-wrap gap-6 pt-6">
              {stayCards.map((card, i) => (
                <div
                  key={i}
                  className="shrink-0 cursor-pointer"
                  style={{ width: '303px' }}
                  onClick={() => {
                    window.history.pushState({}, "", "/stay");
                    window.dispatchEvent(new PopStateEvent("popstate"));
                  }}
                >
                  <Card
                    cardType={card.type}
                    title={card.title}
                    subtitle={card.subtitle}
                    dates={"dates" in card ? card.dates : card.details}
                    price={card.price}
                    originalPrice={"originalPrice" in card ? card.originalPrice : undefined}
                    rating={card.rating}
                    reviews={"reviews" in card ? card.reviews : undefined}
                    isSuperhost={"isSuperhost" in card ? card.isSuperhost : undefined}
                    showPreview={true}
                    previewImage={imageUrl(`preview-${(i % 9) + 1}`)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-[280px] border-t border-gray-200 bg-white">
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
    </div>
  );
}

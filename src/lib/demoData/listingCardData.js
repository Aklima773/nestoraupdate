import lakeview from '../../../public/assets/handipackedCard/Lackview.jpg'
import CozyFamily from '../../../public/assets/handipackedCard/CozyFamily.jpg'
import Elegant from '../../../public/assets/handipackedCard/Elegant.jpg'
import ModernDowntown from '../../../public/assets/handipackedCard/ModernDowntown.png'
import Serene from '../../../public/assets/handipackedCard/Serene.jpg'
import spacious from '../../../public/assets/handipackedCard/spacious.jpg'
import Studio from '../../../public/assets/handipackedCard/Studio.jpg'
import Sunny from '../../../public/assets/handipackedCard/Sunny.jpg'

export const listingCardData = [
  {
    id: 1,
    images: [lakeview, CozyFamily, Elegant],
    title: "Lake view Luxury Apartment",
    location: "257 E 28th St, Brooklyn, NY 11226",
    bed: "3 Bed", bath: "3 Bath", sqf: "2350 sqf",
    price: "$1200–$1500", priceType: "monthly",
    badge: "Featured",
    variant: "action-buttons",   // ← icon buttons
  },
  {
    id: 2,
    images: [Studio, lakeview, CozyFamily],
    title: "Studio Apartment",
    location: "257 E 28th St, Brooklyn, NY 11226",
    bed: "1 Bed", bath: "1 Bath", sqf: "450 sqf",
    price: "$1200–$1500", priceType: "monthly",
    badge: "Featured",
    variant: "action-buttons",
  },
  {
    id: 3,
    images: [ModernDowntown, Studio, CozyFamily],
    title: "Modern Downtown Loft",
    location: "257 E 28th St, Brooklyn, NY 11226",
    bed: "1 Bed", bath: "1 Bath", sqf: "450 sqf",
    price: "$1200–$1500", priceType: "monthly",
    badge: "Sold",
    variant: "action-buttons",
  },
  {
    id: 4,
    images: [CozyFamily, Serene, spacious],
    title: "Cozy Family Home in Suburbs",
    location: "257 E 28th St, Brooklyn, NY 11226",
    bed: "3 Bed", bath: "3 Bath", sqf: "2350 sqf",
    price: "$350,000", priceType: "fixed",
    badge: "For Sale",
    variant: "view-details",     // ← View Details button
  },
  {
    id: 5,
    images: [spacious, Sunny, CozyFamily],
    title: "Spacious Penthouse with Views",
    location: "257 E 28th St, Brooklyn, NY 11226",
    bed: "3 Bed", bath: "3 Bath", sqf: "2350 sqf",
    price: "$350,000", priceType: "fixed",
    badge: "For Sale",
    variant: "view-details",
  },
  {
    id: 6,
    images: [Studio, CozyFamily, Elegant],
    title: "Sunny Studio Near Central Park",
    location: "257 E 28th St, Brooklyn, NY 11226",
    bed: "1 Bed", bath: "1 Bath", sqf: "450 sqf",
    price: "$1200–$1500", priceType: "monthly",
    badge: "Sold",
    variant: "action-buttons",
  },
  {
    id: 7,
    images: [Serene, lakeview, spacious],
    title: "Serene Garden Home in Westwood",
    location: "257 E 28th St, Brooklyn, NY 11226",
    bed: "3 Bed", bath: "3 Bath", sqf: "2350 sqf",
    price: "$350,000", priceType: "fixed",
    badge: null,
    variant: "view-details",
  },
  {
    id: 8,
    images: [CozyFamily, spacious, Sunny],
    title: "Oceanfront Escape Santa Monica",
    location: "257 E 28th St, Brooklyn, NY 11226",
    bed: "3 Bed", bath: "3 Bath", sqf: "2350 sqf",
    price: "$350,000", priceType: "fixed",
    badge: "For Sale",
    variant: "view-details",
  },
];

/* Recently viewed thumbnails for map sidebar */
export const recentlyViewedData = [
  { image: lakeview,   title: "Lake view" },
  { image: Studio,     title: "Studio" },
  { image: CozyFamily, title: "Cozy Family" },
  { image: Serene,     title: "Serene" },
];
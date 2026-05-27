import Image from "next/image";
import { Phone, Calendar, MessageCircle, Star, BadgeCheck } from "lucide-react";

export default function AgentHeader({ agent }) {
  const {
    img,
    name,
    designation,
    ratings,
    listings,
    star,
    badge,
    phone,
    whatsapp
  } = agent || {};

  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row gap-8 items-start md:items-center">
      
      {/* Profile Image */}
      <div className="relative w-full md:w-48 h-64 md:h-48 flex-shrink-0">
        <Image
          src={img}
          alt={name}
          fill
          className="object-cover rounded-2xl"
        />
      </div>

      {/* Content Area */}
      <div className="flex-1 w-full">
        {/* Name and Badge Row */}
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-[#001c3d]">{name}</h1>
            {badge && (
              <span className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold border border-blue-100">
                <BadgeCheck size={14} />
                {badge}
              </span>
            )}
          </div>
          <button className="px-8 py-2 border border-blue-600 text-blue-600 rounded-full text-sm font-bold hover:bg-blue-50 transition-colors">
            Follow
          </button>
        </div>

        {/* Designation and Location */}
        <p className="text-gray-600 text-lg mb-2">
          {designation} <span className="mx-2 text-blue-400">•</span> Beverly Hills & Greater LA
        </p>

        {/* License */}
        <p className="text-gray-700 font-medium mb-4">
          License: <span className="text-gray-500">Lic. #01234567</span>
        </p>

        {/* Ratings and Listings */}
        <div className="flex items-center gap-2 mb-8 text-gray-700">
          <span className="font-bold">{star}</span>
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill="currentColor" />
            ))}
          </div>
          <span className="text-gray-500 underline cursor-pointer">{ratings}</span>
          <span className="mx-2 text-blue-400">•</span>
          <span className="font-medium">{listings} Active/Recent Listings</span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Contact Button */}
          <a
            href={`tel:${phone}`}
            className="flex items-center justify-center gap-2 bg-[#0066ff] text-white py-4 px-6 rounded-full font-bold hover:bg-blue-700 transition-all"
          >
            <Phone size={20} />
            Contact
          </a>

          {/* Schedule Button */}
          <button className="flex items-center justify-center gap-2 bg-[#f4f8ff] text-[#001c3d] py-4 px-6 rounded-full font-bold border border-blue-200 hover:bg-blue-100 transition-all">
            <Calendar size={20} className="text-blue-600" />
            Schedule a Visit
          </button>

          {/* WhatsApp Button */}
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#00c853] text-white py-4 px-6 rounded-full font-bold hover:bg-green-600 transition-all"
          >
            <MessageCircle size={20} />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
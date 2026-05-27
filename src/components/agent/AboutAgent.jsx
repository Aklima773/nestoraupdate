"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function AboutAgent({ agent }) {
  const [isExpanded, setIsExpanded] = useState(false);


  const fullText = `David Lee is a trusted Residential Property Specialist with over 8 years of experience helping families find their perfect homes. He’s known for his local expertise, clear communication, and dedication to making every move smooth and stress-free. Experience elevated living in this stunning 4-bedroom villa nestled in the heart of Beverly Hills. Designed with sophistication and comfort in mind, this home features open-concept living spaces, floor-to-ceiling windows, and seamless indoor-outdoor flow. The gourmet kitchen, private pool, landscaped garden, and luxurious master suite make this villa a perfect retreat for modern families or entertainers.`;

  return (
    <section className="py-8">
   
      <h2 className="text-3xl font-bold text-[#001c3d] mb-6">
        About {agent?.name || " "}
      </h2>

      <div className="relative">
        <p
          className={`text-gray-600 leading-relaxed text-lg transition-all duration-300 ${
            !isExpanded ? "line-clamp-3" : ""
          }`}
        >
          {agent.about}
        </p>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 flex items-center gap-1 text-[#001c3d] font-bold hover:underline transition-all"
        >
          {isExpanded ? (
            <>
              See less <ChevronUp size={20} />
            </>
          ) : (
            <>
              See more <ChevronDown size={20} />
            </>
          )}
        </button>
      </div>
    </section>
  );
}
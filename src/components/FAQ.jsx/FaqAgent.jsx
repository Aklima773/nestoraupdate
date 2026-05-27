 "use client";
import { useState } from "react";
import Container from "@/components/container/Container";
import { ChevronDown } from "lucide-react";
import { faqAgentData } from "@/lib/demoData/faqAgentData";


export default function FaqAgent() {
  const [openId, setOpenId] = useState(1);

  return (
    <section className="py-25 bg-white">
    
        <div className="flex  items-start gap-8">
          
      
          <div className="w-full">
            <h2 className="text-6xl font-bold text-accent leading-[120%] tracking-[-2%] mb-4">
              Frequently Asked Questions to Help You Make Informed Decisions
            </h2>
           
          </div>

     
          <div className="w-full flex flex-col gap-4">
            {faqAgentData.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`border px-7.5 py-4 rounded-xl transition-all duration-300 ${
                    isOpen 
                      ? "openBgborder openBg py-8 px-7.5" 
                      : "border-base-200 cardbg"
                  }`}
                >
                  <button
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between text-left"
                  >
                    <span className="text-xl font-bold text-accent leading-[100%] tracking-[-2%]">
                      {item.question}
                    </span>
                    <ChevronDown 
                      className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} 
                    />
                  </button>
                  
                  {isOpen && (
                    <div className="mt-6.5 text-base text-base-300 leading-[160%] tracking-[0px]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
     
    </section>
  );
}
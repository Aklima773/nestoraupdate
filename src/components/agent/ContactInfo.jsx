import { Clock } from "lucide-react";

export default function ContactInfo({ agent }) {

  const { 
    name, 
    phone, 
    whatsapp, 
    email 
  } = agent || {};

  return (
    <div className="bg-[#f8f9fa] border border-gray-100 rounded-3xl p-8 shadow-sm">

      <div className="mb-6">
        <h3 className="text-2xl font-bold text-[#001c3d]">Contact {name}</h3>
        <hr className="mt-4 border-gray-200" />
      </div>


      <div className="space-y-4">
    
        <div className="flex items-start gap-2">
          <span className="font-bold text-[#001c3d] min-w-[100px]">Phone:</span>
          <a 
            href={`tel:${phone}`} 
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            {phone}
          </a>
        </div>

      
        <div className="flex items-start gap-2">
          <span className="font-bold text-[#001c3d] min-w-[100px]">Whatsapp:</span>
          <a 
            href={whatsapp} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-600 hover:text-blue-600 transition-colors break-all"
          >
            {whatsapp}
          </a>
        </div>

       
        <div className="flex items-start gap-2">
          <span className="font-bold text-[#001c3d] min-w-[100px]">Email:</span>
          <a 
            href={`mailto:${email}`} 
            className="text-gray-600 hover:text-blue-600 transition-colors underline underline-offset-4"
          >
            {email}
          </a>
        </div>
      </div>

   
      <div className="mt-8 flex items-center gap-2 text-gray-400 italic">
        <Clock size={18} className="text-gray-400" />
        <span className="text-sm">Typically replies within 1 hour</span>
      </div>
    </div>
  );
}
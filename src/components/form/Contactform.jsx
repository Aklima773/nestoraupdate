import { Mail } from "lucide-react"; // Optional: if you use lucide icons
import Button from "../buttons/Button";

export default function ContactForm() {
  return (
    <div className="bg-[#f8f9fa] border border-gray-100 rounded-2xl p-6 shadow-sm">
      <h3 className="text-xl font-bold text-[#001c3d] mb-6">Send a Message</h3>
      
      <form className="space-y-4">
  
        <div>
          <label className="block text-gray-600 mb-2 text-sm font-medium">Name</label>
          <input 
            type="text" 
            placeholder="e.g: John Smith"
            className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
        </div>

   
        <div>
          <label className="block text-gray-600 mb-2 text-sm font-medium">Phone</label>
          <input 
            type="text" 
            placeholder="+1 555 8889090"
            className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
        </div>

        <div>
          <label className="block text-gray-600 mb-2 text-sm font-medium">Email</label>
          <input 
            type="email" 
            placeholder="example@email.com"
            className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
        </div>

   
        <div>
          <label className="block text-gray-600 mb-2 text-sm font-medium">Message</label>
          <textarea 
            rows="4"
            placeholder="Type your message here..."
            className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white resize-none"
          ></textarea>
        </div>

      <Button visible="hidden" className="flex items-center gap-2.5 justify-center ">
        <Mail size={20} />Message Agent</Button>
        
      </form>
    </div>
  );
}
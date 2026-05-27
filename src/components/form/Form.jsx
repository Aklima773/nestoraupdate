import Button from "../buttons/Button";

export default function Form({children,visible='hidden'}) {
  return (
    <div className={``}>
      <div className="p-7.5 border border-base-200 rounded30 cardbg">
        <form className="">

            <h3 className={`text-4xl font-extrabold text-accent mb-7.5 leading-[140%] tracking-[0%] $`}>
        {children}
      </h3>
         
<div className=" flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-5 py-3 rounded-lg border border-base-200 bg-white outline-none focus:border-primary transition-colors text-lg"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-5 py-3 rounded-lg border border-base-200 bg-white outline-none focus:border-primary transition-colors text-lg"
            />
          </div>

          {/* Phone Input */}
          <input
            type="text"
            placeholder="Your Phone"
            className="w-full px-5 py-3 rounded-lg border border-base-200 bg-white outline-none focus:border-primary transition-colors text-lg"
          />

          {/* Message Textarea */}
          <textarea
            placeholder="Write Message"
            rows={6}
            className="w-full px-5 py-3 rounded-lg border border-base-200 bg-white outline-none focus:border-primary transition-colors text-lg resize-none"
          ></textarea>
<div className="flex">
         <Button visible="hidden">Send Messages</Button>
</div>
</div>
          

        </form>
      </div>
    </div>
  );
}
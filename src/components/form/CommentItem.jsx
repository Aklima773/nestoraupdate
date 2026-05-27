import Image from "next/image";

function CommentItem({ name, date, text, image }) {
    return (
        <div className="flex gap-5 items-start">
            <div className="relative w-25 h-25 shrink-0">
                <Image 
                    src={image} 
                    alt={name} 
                    fill 
                    className="rounded-full object-cover" 
                />
            </div>
            <div className="flex flex-col gap-2">
                <div className="flex flex-col">
                    <h4 className="text-lg font-medium text-accent leading-[160%] tracking-[0%]">{name}</h4>
                    <span className="text-sm textgray leading-[160%] tracking-[0%]">{date}</span>
                </div>
                <p className="text-lg leading-[160%] text-base-300 font-regular tracking-[0%]">
                    {text}
                </p>
                <button className="text-primary font-medium text-lg mt-2  w-fit">
                    Reply
                </button>
            </div>
        </div>
    );
};

export default CommentItem;
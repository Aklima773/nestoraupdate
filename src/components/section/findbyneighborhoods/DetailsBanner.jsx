import React from 'react';
import Image from 'next/image';
import { MapPin } from 'lucide-react'; // Optional: for the location icon


const DetailsBanner = ({ location }) => {
    
    const { 
        name ,
        img ,
       price,
       population,
       walkscore,
       transitscroe,
       safetyindex,
       avgRent
     
    } = location || {};

    return (
        <section className="relative w-full h-[600px] overflow-hidden rounded-[32px]">

       
           
            <Image
                src={img}
                alt={name}
                fill
                className="object-cover"
                priority
            />
            
      
            <div className="absolute inset-0 bg-black/20" />

        
            <div className="absolute top-12 left-12 text-white">
                <h1 className="text-6xl font-bold tracking-tight">{name}</h1>
                <div className="flex items-center gap-2 mt-2 opacity-90">
                    <MapPin size={18} />
                    <span className="text-lg">{name}, USA</span>
                </div>
            </div>

        
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[95%]">
                <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-[24px] p-8 flex justify-between items-center text-white">
                    
                    {/* Stat Item Helper Component */}
                    <StatItem label="Median Home Price" value={price} showBorder />
                    <StatItem label="Population" value={population} showBorder />
                    <StatItem label="Walk Score" value={`${walkscore}/100`} showBorder />
                    <StatItem label="Transit Score" value={`${transitscroe}/100`} showBorder />
                    <StatItem label="Safety Index" value={`${safetyindex}/10`} showBorder />
                    <StatItem label="Avg. Rent" value={avgRent} />

                </div>
            </div>
           
        </section>
    );
};


const StatItem = ({ label, value, showBorder }) => (
    <div className={`flex-1 flex flex-col items-start px-6 ${showBorder ? 'border-r border-white/20' : ''}`}>
        <span className="text-sm font-medium opacity-70 mb-1">{label}</span>
        <span className="text-2xl font-bold">{value}</span>
    </div>
);

export default DetailsBanner;
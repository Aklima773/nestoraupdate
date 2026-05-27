'use client';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import Container from '@/components/container/Container';
import Image from 'next/image';
import locationmap from '../../../../public/assets/map/Location.png'

const ContactMap = () => {
  const position = [40.7128, -74.0060]; // New York Coordinates

  return (
    <Container className={"px-25 mt-24"}>
  <div className="relative h-[714px] w-full rounded21 overflow-hidden">

    <Image src={locationmap} alt='location' fill className='object-cover'/>
     
    </div>
    </Container>
  
  );
}

export default ContactMap;
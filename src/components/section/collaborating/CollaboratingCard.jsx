import Container from '@/components/container/Container';
import { collaboratingData } from '@/lib/demoData/collaboratingData';
// Removed unused Next.js Image import since we are using SVG components

const CollaboratingCard = () => {
  return (
    <section className='card-container mt-15'>
      

   <Container className={"px-25"}>
       <div className="border-[1.4px] border-base-200 rounded30 overflow-hidden bg-white">
        
       
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1.4px] bg-base-200">
          
          {collaboratingData.map((data, index) => (
            <div
              key={data.id || index}
              className="w-full bg-white flex items-center justify-center px-20 py-28"
            >
            
              <div className="w-full h-full flex items-center justify-center">
                {data.icon}
              </div>
            </div>
          ))}

        </div>
      </div>

   </Container>

    </section>
  );
};

export default CollaboratingCard;
import Form from "@/components/form/Form";
import CommentForm from "@/components/form/Form";
import Container from "@/components/container/Container";
import React from "react";
import Loaction from "../../../../public/assets/icons/contact/Loaction";






const GetinTouch = () => {
  return (
    <section className=" ">

      <Container className={"px-25"}>

        <div className="flex items-center justify-center gap-7.5">
             <div className="left p-7.5 border border-base-200 rounded30 cardbg flex items-center gap-7.5">

        <div className="office1 w-1/2 bg-base-100 rounded-3xl border border-base-200 p-12">

        <h3 className="text32 font-bold leading-[100%] tracking-[-2%] text-accent mb-25">London Office</h3>

        <div className="info flex flex-col items-start gap-8">

          <div className="location flex items-center gap-4">
            <div className="icon w-17 p-4.5 rounded34 bg-base-400 border border-base-200 flex items-center justify-center">
            <Loaction/>
            </div>
            <div className="content">
             <p className="text-base font-medium leading-[160%] tracking-[0px] text-base-300">Office Location</p>
              <h4 className="text-base font-bold leading-[160%] tracking-[0px] textgray4">45 Baker Street, London, NW1 6XE</h4>

            </div>

          </div>

               <div className="location flex items-center gap-4">
            <div className="icon w-17 p-4.5 rounded34 bg-base-400 border border-base-200 flex items-center justify-center">
            <Loaction/>
            </div>
            <div className="content">
              <p className="text-base font-medium leading-[160%] tracking-[0px] text-base-300">Office Location</p>
              <h4 className="text-base font-bold leading-[160%] tracking-[0px] textgray4">45 Baker Street, London, NW1 6XE</h4>

            </div>

          </div>

               <div className="location flex items-center gap-4">
            <div className="icon w-17 p-4.5 rounded34 bg-base-400 border border-base-200 flex items-center justify-center">
            <Loaction/>
            </div>
            <div className="content">
             <p className="text-base font-medium leading-[160%] tracking-[0px] text-base-300">Office Location</p>
              <h4 className="text-base font-bold leading-[160%] tracking-[0px] textgray4">45 Baker Street, London, NW1 6XE</h4>

            </div>

          </div>

        </div>
          </div>

           <div className="office2 w-1/2 bg-base-100 rounded-3xl border border-base-200 p-12">

      <h3 className="text32 font-bold leading-[100%] tracking-[-2%] text-accent mb-25">London Office</h3>

        <div className="info flex flex-col items-start gap-8">

          <div className="location flex items-center gap-4">
            <div className="icon w-17 p-4.5 rounded34 bg-base-400 border border-base-200 flex items-center justify-center">
            <Loaction/>
            </div>
            <div className="content">
              <p className="text-base font-medium leading-[160%] tracking-[0px] text-base-300">Office Location</p>
              <h4 className="text-base font-bold leading-[160%] tracking-[0px] textgray4">45 Baker Street, London, NW1 6XE</h4>

            </div>

          </div>

               <div className="location flex items-center gap-4">
            <div className="icon w-17 p-4.5 rounded34 bg-base-400 border border-base-200 flex items-center justify-center">
            <Loaction/>
            </div>
            <div className="content">
             <p className="text-base font-medium leading-[160%] tracking-[0px] text-base-300">Office Location</p>
              <h4 className="text-base font-bold leading-[160%] tracking-[0px] textgray4">45 Baker Street, London, NW1 6XE</h4>

            </div>

          </div>

               <div className="location flex items-center gap-4">
            <div className="icon w-17 p-4.5 rounded34 bg-base-400 border border-base-200 flex items-center justify-center">
            <Loaction/>
            </div>
            <div className="content">
               <p className="text-base font-medium leading-[160%] tracking-[0px] text-base-300">Office Location</p>
              <h4 className="text-base font-bold leading-[160%] tracking-[0px] textgray4">45 Baker Street, London, NW1 6XE</h4>

            </div>

          </div>

        </div>
          </div>

      </div>


      <div className="right-contact-form ">

        <Form className="">Get In Touch</Form>

      </div>

      </div>
      </Container>

 
   

    </section>
  );
};

export default GetinTouch;
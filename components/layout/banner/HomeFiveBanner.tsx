"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Thumb from "@/public/images/banner/banner-five-image.png";
import smThumb from "@/public/images/banner/banner-five-s-thumb.png";
import Frame from "@/public/images/purp.svg";
import {Modal, Button} from "react-bootstrap";





const HomeFiveBanner = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const deviceWidth = window.innerWidth;

    if (deviceWidth >= 768) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".banner-five",
          start: "top top",
          end: "+=20%",
          scrub: 1,
          pin: false,
        },
      });

      tl.to(".banner__five-content h1", {
        y: "390px",
        scale: 1.5,
        zIndex: -1,
        opacity: "0.2",
        duration: 3,
      });

      tl.to(
        ".banner__five-content img",
        {
          scale: 1.3,
          duration: 2,
        },
        0
      );

      tl.to(
        ".b-f-s-thumb",
        {
          y: "-200px",
          duration: 2,
        },
        0
      );
    }
  }, []);


  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <section className="banner-five mb300">



    <div className="container">
    <div className="row">
      <div className="col-12 col-lg-9 col-xxl-7">
          <div className="banner-four__content text-left" id="dark">
            <h1 className="title-animation fw-7">
              Take AI Conversations to the Next Level with{" "}
              <span className="text-primary" style={{color:"#735aff !important"}}>Data Joe</span>!
            </h1>






          </div>
        </div>


      <div className="col-12 col-lg-3 col-xxl-5">

            {/*<div className="illustration-holder move">
             <img src="https://mini.bytecode.io/images/ils_05.svg" className="main-illustration w-100 shape0" />
             <img src="https://mini.bytecode.io/images/ils_05_1.svg" className="shapes shape-one" />
             <img src="https://mini.bytecode.io/images/ils_05_2.svg" className="shapes shape-two aos-init aos-animate" data-aos="fade-up" data-aos-anchor=".fancy-feature-two" data-aos-delay="100" data-aos-duration="2000" />
             <img src="https://mini.bytecode.io/images/ils_05_3.svg" className="shapes shape-three aos-init aos-animate" data-aos="fade-up" data-aos-anchor=".fancy-feature-two" data-aos-delay="150" data-aos-duration="2000" />
             <img src="https://mini.bytecode.io/images/ils_05_4.svg" className="shapes shape-four" />
             <img src="https://mini.bytecode.io/images/ils_05_5.svg" className="shapes shape-five" />
             </div>*/}
</div>

      </div>
    </div>


    <Modal show={show} onHide={handleClose}>
           <Modal.Header closeButton>
             <Modal.Title>Ask Data Joe</Modal.Title>
           </Modal.Header>
           <Modal.Body>



                   <div className="container">

                   <div className="chat__list">


                               <div className="chat__item active" id="chat1">

                                 <div className="chat__box your__chat">
                                   <div className="author"><span>You</span></div>
                                   <div className="chat">
                                     <p>What is a chat bot?</p>
                                   </div>
                                 </div>

                                 <div className="chat__box bot__chat">
                                   <div className="author"><span>Bot</span></div>
                                   <div className="chat">
                                     <p>At the most basic level, a chatbot is a computer program that simulates and processes human conversation (either written or spoken), allowing humans to interact with digital devices as if they were communicating with a real person. Chatbots can be as simple as rudimentary programs that answer a simple query with a single-line response, or as sophisticated as digital assistants that learn and evolve to deliver increasing levels of personalization as they gather and process information.</p>
                                   </div>
                                 </div>

                                 <div className="chat__box your__chat">
                                   <div className="author"><span>You</span></div>
                                   <div className="chat">
                                     <p>How do chatbots work?</p>
                                   </div>
                                 </div>

                                 <div className="chat__box bot__chat">
                                   <div className="author"><span>Bot</span></div>
                                   <div className="chat">
                                     <p>Chatbots boost operational efficiency and bring cost savings to businesses while offering convenience and added services to internal employees and external customers. They allow companies to easily resolve many types of customer queries and issues while reducing the need for human interaction.</p>
                                   </div>
                                 </div>

                                 <div className="chat__box your__chat">
                                   <div className="author"><span>You</span></div>
                                   <div className="chat">
                                     <p>What is a chat bot?</p>
                                   </div>
                                 </div>

                                 <div className="chat__box bot__chat">
                                   <div className="author"><span>Bot</span></div>
                                   <div className="chat">
                                     <p>At the most basic level, a chatbot is a computer program that simulates and processes human conversation (either written or spoken), allowing humans to interact with digital devices as if they were communicating with a real person. Chatbots can be as simple as rudimentary programs that answer a simple query with a single-line response, or as sophisticated as digital assistants that learn and evolve to deliver increasing levels of personalization as they gather and process information.</p>
                                   </div>
                                 </div>

                                 <div className="chat__box your__chat">
                                   <div className="author"><span>You</span></div>
                                   <div className="chat">
                                     <p>How do chatbots work?</p>
                                   </div>
                                 </div>

                                 <div className="chat__box bot__chat">
                                   <div className="author"><span>Bot</span></div>
                                   <div className="chat">
                                     <p>Chatbots boost operational efficiency and bring cost savings to businesses while offering convenience and added services to internal employees and external customers. They allow companies to easily resolve many types of customer queries and issues while reducing the need for human interaction.</p>
                                   </div>
                                 </div>
                               </div>

                             </div>

                             </div>





           </Modal.Body>
           <Modal.Footer>

                      <div className="chat__comment mt-5 mlNeg">
                      <div className="container">
                        <div className="fn__chat_comment">
                          <div className="new__chat">
                            <p>Ask it questions, engage in discussions, or simply enjoy a friendly chat.</p>
                          </div>
                          <div className="input-single" id="ask">

                          <textarea name="c-message" id="cMessage" rows={3} placeholder="Type A Message"></textarea>
                          <button type="submit" className="btn btn--primary arrow">

                            </button>
                          </div>

                        </div>
                      </div>
                      </div>





           </Modal.Footer>
         </Modal>






      <div className="b-five-wrapper hero-banner-five">



      </div>

      <div className="b-f-s-thumb">
        <Image src={smThumb} alt="Image" priority />
      </div>
      <Link className="scroll-position-btn" href="#scrollPosition" style={{opacity:"1 !important"}} onClick={handleShow}>
        <Image src={Frame} alt="Image" priority />
        <i className="bi bi-arrow-down"></i>
      </Link>





    </section>
  );
};

export default HomeFiveBanner;

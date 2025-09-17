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
import Frame from "@/public/images/frame-one.png";

const HomeFourBanner = () => {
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


  const [showSlide, setShowSlide] = useState(false);

  const handleClick = async () => {
  setShowSlide(true)

  }

  return (
    <section className="banner-five">

    <div className="container">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-lg-12 col-xxl-10">
          <div className="banner-four__content text-center">
            <h1 className="title-animation fw-7 text-white">
              Take AI Conversations to the Next Level with{" "}
              <span className="text-primary">Data Joe</span>!
            </h1>
          </div>
        </div>
      </div>
    </div>


    <div className="chat__comment">
    <div className="container">
      <div className="fn__chat_comment">
        <div className="new__chat">
          <p>Ask it questions, engage in discussions, or simply enjoy a friendly chat.</p>
        </div>
      <div className="input-single" id="ask">

      <textarea name="c-message" id="cMessage" rows={3} placeholder="Type A Message"></textarea>
      <button type="submit" className="btn btn--primary arrow" onClick={handleClick}>



        </button>
      </div>

      </div>
    </div>
    </div>


    <div className="container">

    <div  className={showSlide ? "chat__list" : "displayNone"}>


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

<div className="hidden">
      <div className="b-f-s-thumb">
        <Image src={smThumb} alt="Image" priority />
      </div>
      <Link className="scroll-position-btn" href="#scrollPosition">
        <Image src={Frame} alt="Image" priority />
        <i className="bi bi-arrow-down"></i>
      </Link>
    </div>
    </section>
  );
};

export default HomeFourBanner;

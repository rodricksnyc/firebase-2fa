"use client";
import { useState, useEffect, Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import Frame from "@/public/images/frame-one.png";
import frame from "@/public/images/frame-one.png";


import Tilt from 'react-parallax-tilt';

import {Col, Row} from "react-bootstrap";




const HomeSevenBanner = () => {

  return (
    <Fragment>
      <section className="banner-seven">
        <div className="container">
          <div className="row">
            <div className="col-12 col-lg-9 col-xxl-7">
              <div className="banner-seven__content">
                <h1 className="title-animation fw-9" style={{fontSize: "75px"}}>
                  Take AI to the Next Level with Data Joe!
                </h1>
                <div className="banner-seven__group">

                </div>
                <div className="section__cta text-start">


                </div>
              </div>

            </div>
          </div>
        </div>


        <div className="banner-seven__thumb">
        <div className="illustration-holder d-inline-block ms-xxl-5 mt-40 lg-mt-10">
          <Tilt>
          {/*<img src="https://mini.bytecode.io/images/ils_08.svg" alt="" className="transform-img-meta"/>*/}
          </Tilt>
          {/*<img src="https://mini.bytecode.io/images/ils_08_1.svg" alt="" className="shapes oneShape"/>*/}
          </div>
        </div>
        <div className="container purple">
            <div className="row">

            <div className="col-md-8 col-sm-12">

            <div className="chat__comment">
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

        </div>
       </div>
      <div className="row">

        <div className="col-md-12 col-sm-12">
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
								</div>



							</div>

							</div>


             </div>
          </div>

      </div>

  </section>



        <Link className="scroll-position-btn" href="#scrollPosition">
          <Image src={Frame} alt="Image" priority />
          <i className="bi bi-arrow-down"></i>
        </Link>


    </Fragment>
  );
};

export default HomeSevenBanner;

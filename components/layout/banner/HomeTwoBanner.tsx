"use client";
import { useState, useEffect, Fragment } from "react";

import Image from "next/image";
import Link from "next/link";
import bannerThumb from "@/public/images/banner/banner-two-thumb.png";
import Frame from "@/public/images/purp.svg";

import Tilt from 'react-parallax-tilt';

import {Col, Row, Modal, Button} from "react-bootstrap";
const HomeTwoBanner = () => {

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);




  return (
    <section className="banner-seven" id="new" style={{paddingBottom:"200px"}}>
      <div className="container mb300">
        <div className="row mb300">
          <div className="col-12 col-lg-7 col-xxl-7">
            <div className="banner-seven__content">
              <h1 className="title-animation fw-9" style={{fontSize: "65px", lineHeight:"1.4"}}>
                Take AI to the Next Level with Data Joe!
              </h1>

              <h3 className="mt-5">Ask Joe a question!</h3>

              <Link id="moveUp" className="scroll-position-btn" href="#scrollPosition" style={{opacity:"1 !important"}} onClick={handleShow}>
                <Image src={Frame} alt="Image" priority />
                <i className="bi bi-chat-dots"></i>
              </Link>


            </div>

          </div>
        </div>
      </div>
      <div className="banner-seven__thumb">
      <div className="illustration-holder d-inline-block ms-xxl-5 mt-40 lg-mt-10">

    
        </div>
      </div>
      <div className="container purple">
        {/*<Row>

          <Col md={8} sm={12}>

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

        </Col>
     </Row>*/}



     <Modal show={show} onHide={handleClose} className="changeIt">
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





    </div>

</section>

  );
};

export default HomeTwoBanner;

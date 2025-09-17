"use client";
import React, { Fragment, useEffect, useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Thumb from "@/public/images/banner/banner-three-thumb.png";
import smThumb from "@/public/images/banner/banner-three-s-thumb.png";
import Frame from "@/public/images/frame-one.png";
import Frame2 from "@/public/images/bot.png";
import Frame3 from "@/public/images/purp.svg";
import { sdk } from "../../../helpers/CorsSessionHelper";
import { collection, addDoc, getDocs } from "firebase/firestore";
import db from "../../../utils/firestore";

import Tilt from 'react-parallax-tilt';

import { Col, Row, Tabs, Tab, Container } from "react-bootstrap";
import EmbedDashboard1 from "../../EmbedDashboard/EmbedDashboard1";
import EmbedDashboard2 from "../../EmbedDashboard/EmbedDashboard2";
import EmbedDashboard3 from "../../EmbedDashboard/EmbedDashboard3";
import EmbedDashboard4 from "../../EmbedDashboard/EmbedDashboard4";

import EmbedQuery from "../../EmbedDashboard/EmbedQuery";
import { EmbedSDKInit } from "@/components/common/EmbedInit";


interface Question {
  question: string,
  timestamp: number,
  url: string
}

const HomeThreeBanner = () => {
  const [askedQuestions, setAskedQuestion] = useState<Question[]>([]);

  EmbedSDKInit();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const bannerThree = document.querySelector(".banner-three");
    const deviceWidth = window.innerWidth;

    if (bannerThree && deviceWidth >= 768) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: bannerThree,
          start: "center center",
          end: "+=40%",
          scrub: 1,
          pin: false,
        },
      });

      tl.to(".banner-t-s-thumb", {
        transform: "scale(1.2)",
        y: "300px",
        opacity: 0.5,
        duration: 3,
      });
    }
  }, []);

  useEffect(() => {
    const fetchAskedQuestions = async () => {
      const querySnapshot = await getDocs(collection(db, "askedQuestions"));
      const questions = querySnapshot.docs.map((doc) => ({
        ...doc.data() as Question
      }));

      setAskedQuestion(questions);
    }

    fetchAskedQuestions();
  }, []);

  const [showSlide, setShowSlide] = useState(false);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('default', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric'
    });
  };

  const handleClick = async () => {
    setShowSlide(true)
  }

  //starting of embed Explore
  const [queryUrl, setQueryUrl] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [textValue, setTextValue] = useState("");
  const [showMenu2, setShowMenu2] = useState(false);
  const [showGuy, setShowGuy] = useState(false);
  const [showFloat, setShowFloat] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [questions, setQuestions] = useState();
  const [user, setUser] = useState({})
  const [currentQuestion, setCurrentQuestion] = useState({})
  const [history, setHistory] = useState("");
  const [isHistory, setIsHistory] = useState(false);
  const [link, setLink] = useState("");
  const [isLink, setIsLink] = useState(false);
  const [showHeart, setShowHeart] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [tab, setTab] = useState(false);
  const [show5, setShow5] = useState(false);
  const hostUrl = `https://nabcanalytics.cloud.looker.com`;

  function getBaseUrl(url: string) {
    const parts = url.split('&');
    return parts[0];
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();



    try {
      // const newQuestion = {
      //   question: inputValue,
      //   timestamp: Date.now(),
      //   // url: getBaseUrl(`https://bytecodeef.looker.com/embed/query/${res.body}`),
      // } as Question

      // await addDoc(collection(db, "askedQuestions"), newQuestion);

      // setAskedQuestion([...askedQuestions, newQuestion]);

      setShowHeart(false)
      setIsHistory(false);

      setShowMenu2(true);
      setShowGuy(false);
      setIsFetching(true);

      console.log(inputValue,"inputValue")

      const res = await fetch(`/apis/proxy-function1`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputValue: inputValue }),
      });
      const data = await res.text();

      console.log(data, "data")

      setQueryUrl(data);


      const newQuestion = {
        question: inputValue,
        timestamp: Date.now(),
        url: getBaseUrl(`https://nabcanalytics.cloud.looker.com/embed/query/${data}`),
      } as Question

      await addDoc(collection(db, "askedQuestions"), newQuestion);

      setAskedQuestion([...askedQuestions, newQuestion]);


      setTimeout(function() {
        setIsFetching(false);

         clearField()
      }, 3000)

    } catch (error) {
      console.error(error);
    }
    // var newQuestion = {
    //   id:uuidv4(),
    //   question: inputValue,
    //   url: getBaseUrl(`${hostUrl}/embed/query/${res.body}`),
    //   timestamp: res.headers.date,
    // };
    // let _newQuestionRes = await createQuestion(newQuestion.id,user.id, newQuestion.question,newQuestion.url,sdk);
    // console.log("new question", _newQuestionRes)
    // setCurrentQuestion({...newQuestion})
    //
    //
    // setQuestions([...questions, newQuestion]);
    //
    //
    // extensionSDK.saveContextData([...questions, newQuestion]);

    // var newURL = getBaseUrl(`${hostUrl}/embed/query/${queryUrl}`)

  };

  const grabURL = (question: Question) => {
    setShowHeart(false)
    setIsHistory(false);

    setShowMenu2(true);
    setShowGuy(false);
    setIsFetching(true);

    const data = question.url.replace("https://nabcanalytics.cloud.looker.com/embed/query/","")

    setQueryUrl(data);

    setTimeout(function() {
      setIsFetching(false);

        clearField()
    }, 3000)
  };

  const handleFeedback = async (feedback) => {
    setShowHeart(true)
    setShowGuy(false)
    let _currentQuestion = { ...currentQuestion };
    let res = await updateFeedback(_currentQuestion.id, feedback, sdk)
  }

  const clearField = () => {
    setInputValue('');
  };

  const [isExpanded, setIsExpanded] = useState(false);

  const toggleDiv = () => {
    setIsExpanded(!isExpanded);
  };


  const [isVisible, setIsVisible] = useState(false);

useEffect(() => {
  const timeoutId = setTimeout(() => {
    setIsVisible(true);
  }, 5600); // 5000 milliseconds (5 seconds)

  return () => clearTimeout(timeoutId);
}, []);


  return (
    <Fragment>
      <section className="banner-seven">
        <div className="container-fluid p4">
          <div className="row topSection">
            <div className="col-12 col-lg-12 col-xxl-12">
              <div className="banner-seven__content">
                <h1 id="main1" className="title-animation fw-9">
                Take your blueberry sales and production knowledge to the next level with AI and Blue IQ
                </h1>
                <div className="banner-seven__group">
                </div>
                <div className="section__cta text-start">

                <a onClick={toggleDiv}
                style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.5s ease-in-out' }}
                className="btn btn--primary">Try Our Chat Bot!</a>

                {/*<p onClick={handleClick}>Chat Bot</p>*/}
                </div>
              </div>
            </div>
          </div>
        </div>




        {/*<div className="banner-seven__thumb">
          <div className="illustration-holder d-inline-block ms-xxl-5 mt-40 lg-mt-10">
            <Tilt>
              <Image src={Frame2} alt="Image" className="transform-img-meta blueberryGuy" />
              <img src="https://mini.bytecode.io/images/ils_08.svg" alt="" className="transform-img-meta"/>
            </Tilt>
            <Image width={600} height={600} style={{ objectFit: "contain" }} src="https://mini.bytecode.io/images/ils_08_1.svg" alt="" className="shapes oneShape" />
          </div>
        </div>*/}

        <div className="container-fluid p4 position-relative">
          <div className="b-f-s-thumb" style={{ display: "none" }}>
            <Image src={smThumb} alt="Image" priority />
          </div>
          <Link className="scroll-position-btn two" href="#scrollPosition" style={{ opacity: "0 !important" }}>
            <Image src={Frame3} alt="Image" priority />
            <i className="bi bi-arrow-down"></i>
          </Link>



        <div className="purple"
        style={{
          height: isExpanded ? '800px' : '40px',
          opacity: isExpanded ? 1 : 0,
          transition: 'height 0.3s ease-in-out, opacity 0.3s ease-in-out',
        }}>
            <div className="row">
              <div className="col-md-8 col-sm-12">
                <div className="chat__comment">
                  <div className="fn__chat_comment">
                    <div className="new__chat">
                      <p>Type in a question to see a returned viz with data!</p>
                    </div>
                    <div className="input-single" id="ask">
                      <form onSubmit={handleSubmit}>
                        <input
                          type="text"
                          className="form-control one"
                          onChange={(event) => setInputValue(event.target.value)}
                          value={inputValue}
                        />
                        <a className="btn btn--primary arrow" onClick={handleSubmit}>
                        </a>
                      </form>
                      {/*<textarea name="c-message" id="cMessage" rows={3} placeholder="Type A Message"></textarea>
            <button type="submit" className="btn btn--primary arrow" onClick={handleClick}>

              </button>*/}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/*<div className={showSlide ? "row" : "displayNone"}>*/}
            <div className="row">
              <div className="col-md-4">
                <div className="chat__list">
                  {askedQuestions
                    .slice()
                    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                    .map((question, index) => (
                      <div className="chat__item active" id="chat1" key={index}>
                        <div className="chat__box your__chat">
                          <div className="author">
                            <span>YOU</span>
                          </div>
                          <div className="chat">
                          <p className="small">{formatDate(question.timestamp)}</p>
                            <p>{question.question}</p>
                          </div>
                        </div>

                        <div className="chat__box bot__chat">
                          <div className="author">
                            <span>BOT</span>
                          </div>
                          <div className="chat">
                          <p className="small">{formatDate(question.timestamp)}</p>
                            <a href="#" onClick={(e) => {grabURL(question);}}>{question.url} asdfasdfasdfasdf</a>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <div className="embed-responsive embed-responsive-16by9 small col-md-8 col-sm-12 explore">


              <div className="position-relative moveTopHigh">

              <span className={isFetching ? "demo-btn ripple-btn tran3s" : "demo-btn ripple-btn tran3s hidden"}>Please wait while I get your viz ready!</span>


</div>
                <EmbedQuery
                  inputValue={inputValue}
                  setInputValue={setInputValue}
                  queryUrl={queryUrl}
                  showMenu2={showMenu2}
                  setShowMenu2={setShowMenu2}
                  handleSubmit={handleSubmit}
                  setShowGuy={setShowGuy}
                  showGuy={showGuy}
                  history={history}
                  isHistory={isHistory}
                  link={link}
                  isLink={isLink}
                />
              </div>
            </div>
          </div>

        </div>


        <Link className="scroll-position-btn" href="">
          <Image src={Frame} alt="Image" priority />
          <i className="bi bi-arrow-down"></i>
        </Link>
      </section>
      <section className="section craft" style={{background:"white",  padding: "40px 0px"}}>


        <div className="container-fluid">

        <h3 className="text-center pt-2 pb-5 mb-2" style={{color:"#120f23", fontWeight: 600}}>Category Data Dashboard</h3>
          <Tabs
            defaultActiveKey="spins"
            className="mb-3 mt-0"
            id="scrollPosition"
          >
            <Tab eventKey="spins" title="Retail - SPINS">
              <Col sm={12} md={12} lg={12} className="embed-responsive embed-responsive-16by9" id="largest">
                <EmbedDashboard1 />
              </Col>
            </Tab>
            <Tab eventKey="ams" title="USDA - AMS">
              <Col sm={12} md={12} lg={12} className="embed-responsive largest embed-responsive-16by9" id="largest">
                <EmbedDashboard4 />
              </Col>
            </Tab>
            <Tab eventKey="export" title="EXPORT - USDA | FAS">
              <Col sm={12} md={12} lg={12} className="embed-responsive largest embed-responsive-16by9" id="largest">
                <EmbedDashboard3 />
              </Col>
            </Tab>
            <Tab eventKey="imports" title="USDA Imports">
              <Col sm={12} md={12} lg={12} className="embed-responsive largest embed-responsive-16by9" id="largest">
                <EmbedDashboard2 />
              </Col>
            </Tab>
          </Tabs>
        </div>
      </section>
    </Fragment>
  );
};

export default HomeThreeBanner;

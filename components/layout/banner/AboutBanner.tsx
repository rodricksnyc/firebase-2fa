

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


const AboutBanner = () => {
  return (




      <section className="banner-seven newPadding">
      <div className="container-fluid p4">
        <div className="row topSection">
          <div className="col-12 col-lg-12 col-xxl-12">
            <div className="banner-seven__content">



              <h1 style={{textTransform: "capitalize !important"}} id="main1" className="title-animation fw-9 title-anim-active title-animation fw-7 text-white">
                BerrySmart Insights{" "}
                <span className="text-primary"></span>
              </h1>

      <div className="text-start">

    <h4 className="mb-3" style={{color:"#fff"}}>BerrySmart Insights is an opt-in program available to industry growers and marketers.</h4>
    <h4 className="mb-5" style={{color:"#fff"}}>If you’re interested in enrolling your organization in the BerrySmart Insights program, email Joseph Vargas at jvargas@nabcblues.org.</h4>
      </div>
    </div>
  </div>
</div>


</div>





    </section>
  );
};

export default AboutBanner;

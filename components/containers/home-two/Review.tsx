"use client";

import React, { Fragment, useEffect, useState, FormEvent } from "react";
import { sdk } from "../../../helpers/CorsSessionHelper";

import EmbedDashboard1 from "../../EmbedDashboard/EmbedDashboard1";
import EmbedDashboard2 from "../../EmbedDashboard/EmbedDashboard2";
import EmbedDashboard3 from "../../EmbedDashboard/EmbedDashboard3";
import EmbedDashboard4 from "../../EmbedDashboard/EmbedDashboard4";

import EmbedQuery from "../../EmbedDashboard/EmbedQuery";
import { EmbedSDKInit } from "@/components/common/EmbedInit";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/swiper-bundle.css";
import One from "@/public/images/t-one.png";
import Two from "@/public/images/t-two.png";
import Three from "@/public/images/t-three.png";


import {Container, Row, Col, Button, Nav, Tab, Modal, Form} from "react-bootstrap";

const Review = () => {
  EmbedSDKInit();

  return (
    <section className="section review newPill" style={{background:"white", padding:0}}>


        <Container fluid className="p-0 dashboard position-relative">


      <Row>
        <Col sm={12} md={12} id="largest" className="pt-3 embed-responsive largest embed-responsive-16by9">


      <iframe src="https://embed-dot-seraphic-ripsaw-360618.uc.r.appspot.com/?email=elizabeth.rodricks%40bytecode.io&organization_id=ec19dc32-9600-ee11-a81c-000d3a7df00d"/>

        </Col>

      </Row>
</Container>
    </section>
  );
};

export default Review;

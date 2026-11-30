import React from "react";

import Banner from "./Banner";
import H1 from "./H1";
import H2 from "./H2";
import CyberComparision from "./CyberComparision";
import WhyChoose from "./WhyChoose";
import Techpartner from "./Techpartner";
import ServicesCarousel from "./ServicesCarousel";
import ScrollStack from "./ScrollStack";

const Home = () => {
  return (
    <>
      <Banner />
      <H1 />
      <H2 />
      <ScrollStack/>
      <ServicesCarousel/>
      <Techpartner/>
      <CyberComparision/>
      <WhyChoose/>
    </>
  );
};

export default Home;
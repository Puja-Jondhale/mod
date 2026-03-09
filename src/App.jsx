import React from "react";
import Header from "./component/Header";
import Hero from "./component/Hero";
import Home from "./component/Home";
import SolarSolutions from "./component/SolarSolutions";
import EcoTechnology from "./component/EcoTechnology";
import TrustedSection from "./component/Trusted";
import ImpactSection from "./component/Impact";
import ProcessSection from "./component/Process";
import TestimonialPage from "./component/TestimonialPage";
import GreenerFuture from "./component/GreenerFuture";
import ContactPage from "./component/Contactpage";
function App() {
  return (
    <>
      <Header />
      <Hero />
      <Home />
      <SolarSolutions />
      <EcoTechnology/>
      <TrustedSection/>
      <ImpactSection/>
      <ProcessSection/>
      <TestimonialPage/>
      <GreenerFuture/>
      <ContactPage/>
    </>
  );
}

export default App;
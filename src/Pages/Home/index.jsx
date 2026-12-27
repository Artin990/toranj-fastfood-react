import { motion, useScroll, useSpring } from "framer-motion";
import Hero from "./Hero";
import DownloadApp from "./DownloadApp";
import Services from "./Services";
import ContactUs from "./ContactUs";
import SpecialDiscount from "./SpecialDiscount";
import CatergoryList from "./CategoryList";

export default function Home() {

  return (
    <>
      <Hero />
      <SpecialDiscount />
      <CatergoryList />
      <DownloadApp />
      <Services />
      <ContactUs />
    </>
  );
}

import ChapterRail from "@/components/ChapterRail";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/SmoothScroll";
import SceneLayer from "@/components/scene/SceneLayer";
import Experience from "@/components/sections/Experience";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Menu from "@/components/sections/Menu";
import Reservation from "@/components/sections/Reservation";
import Story from "@/components/sections/Story";

export default function Home() {
  return (
    <>
      <Loader />
      <SmoothScroll />
      {/* The restaurant: a fixed WebGL layer the camera moves through as you scroll. */}
      <SceneLayer />
      <Nav />
      <ChapterRail />

      <main className="relative">
        <Hero />
        <Story />
        <Menu />
        <Experience />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}

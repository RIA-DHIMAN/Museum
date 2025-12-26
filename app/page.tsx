import HeroBanner from "./components/HeroBanner";
import DoorSection from "./components/DoorSection";
import HorizontalGallery from "./components/HorizontalGallery";
import CollectionSection from "./components/CollectionSection";
import GsapAnimations from "./components/GsapAnimations";
import HistorySection from "./components/HistorySection";
import ExploreSection from "./components/ExploreSection";
import VideoSection from "./components/VideoSection";
import VisitSection from "./components/VisitSection";
export default function Home() {
  return (
    <>
      <HeroBanner />
      <DoorSection />
      <HorizontalGallery />
      <CollectionSection />
      <HistorySection/>
      <ExploreSection/>
      <VideoSection/>
      <VisitSection/>
        <GsapAnimations />
    </>
  );
}

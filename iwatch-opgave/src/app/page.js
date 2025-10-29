import Image from "next/image";
import ColIndicator from "../../public/color-Indicator.png";

import WatchGrid from "./components/WatchGrid";
import TextSection from "./components/TextSection";
import Navigation from "./components/Navigation";

export default function Home() {
  return (
    <div className="back">
      <header>
        <Navigation />
      </header>

      <main>
        {/* <LinkButton styling="buy-butt" link="#0" text="Buy Now!!" /> */}
        <TextSection />
        <WatchGrid />
        <Image src={ColIndicator} alt="Color swatcher" className="color-swatch" width={45} height="auto" />
      </main>
    </div>
  );
}

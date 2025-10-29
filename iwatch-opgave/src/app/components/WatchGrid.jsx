import WatchDisplay from "./WatchDisplay";
import Image from "next/image";
import NavyImage from "../../../public/navy.png";
import OceanImage from "../../../public/ocean.png";
import MintImage from "../../../public/mint.png";

const WatchGrid = () => {
  return (
    <div className="watch-grid">
      <Image src={NavyImage} alt="Picture of a mint appl watch" width={500} height={500} />
      <div>
        <WatchDisplay source={NavyImage} identity="navy" />
        <WatchDisplay source={MintImage} identity="mint" />
        <WatchDisplay source={OceanImage} identity="ocean" />
      </div>
    </div>
  );
};

export default WatchGrid;

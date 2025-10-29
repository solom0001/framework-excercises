import Image from "next/image";
import MintImage from "../../../public/mint.png";

const WatchDisplay = ({ source, identity }) => {
  return (
    <div className="watch-wrapper" id={identity}>
      <Image src={source} alt="Picture of a mint appl watch" width={150} height={150} />
    </div>
  );
};

export default WatchDisplay;

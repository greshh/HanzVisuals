import Image from "next/image";
import Footer from "../../footer";
import Parallax from "./parallax";
import Spotify from "../spotify";

export const metadata = {
  title: "SAS Slam 2026 | Photography | Hanz Visuals",
  description: "Explore basketball photography for SAS Australasian Slam 2026 by Hanz Visuals.",
};

export default function SAS_Slam_2026() {
  return (
    <div className="relative h-fit w-full">
      {/* <Spotify 
        colour="1f1f1f" 
        projectKey="sas-australasian-slam-2026"
        link="https://open.spotify.com/embed/track/1fI2fpUb0zLuMPwEzIuoOr?utm_source=generator&theme=0&autoplay=1"
      /> */}
      <Parallax projectKey="sas-australasian-slam-2026" />
      <Footer/>
    </div>
  );
}
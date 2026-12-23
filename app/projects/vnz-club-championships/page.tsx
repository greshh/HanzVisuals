import Image from "next/image";
import Footer from "../../footer";
import Parallax from "./parallax";
import Spotify from "../spotify";

export const metadata = {
  title: "VNZ Club Champs | Photography | Hanz Visuals",
  description: "Explore volleyball photography for VNZ Club Champs by Hanz Visuals.",
};

export default function VNZ_Club_Championships() {
  return (
    <div className="relative h-fit w-full">
      {/* <Spotify 
        colour="1f1f1f" 
        projectKey="sas-australasian-slam-2026"
        link="https://open.spotify.com/embed/track/1fI2fpUb0zLuMPwEzIuoOr?utm_source=generator&theme=0&autoplay=1"
      /> */}
      <Parallax projectKey="vnz-club-championships" />
      <Footer/>
    </div>
  );
}
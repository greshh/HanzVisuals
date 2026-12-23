import Image from "next/image";
import Footer from "../../footer";
import Parallax from "./parallax";
import Spotify from "../spotify";

export const metadata = {
  title: "UNIM8S Semester 2, 2026 | Photography | Hanz Visuals",
  description: "Explore sports photography for UNIM8S Semester 2 2026 for University of Auckland by Hanz Visuals, including volleyball.",
};

export default function UNIM8S_Semester_2_2026() {
  return (
    <div className="relative h-fit w-full">
      {/* <Spotify 
        colour="1f1f1f" 
        projectKey="unim8s-semester-2-2026"
        link="https://open.spotify.com/embed/track/1fI2fpUb0zLuMPwEzIuoOr?utm_source=generator&theme=0&autoplay=1"
      /> */}
      <Parallax projectKey="unim8s-semester-2-2026" />
      <Footer/>
    </div>
  );
}
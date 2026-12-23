"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import SinglePhotoLayout from "../single-photo-layout";
import TwoPhotoLayout from "../two-photo-layout";
import ThreePhotoLayout from "../three-photo-layout";
import { description, a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z, aa, ab, ac, ad, ae, af } from "./images";
import { TransitionLink } from "../../transition-link";

export default function Parallax({ projectKey }: { projectKey: string }) {
  const bgRef = useRef<HTMLDivElement>(null);
  const scrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      scrollY.current = window.scrollY;
    };

    const animate = () => {
      if (bgRef.current) {
        bgRef.current.style.transform =
          `translateY(${scrollY.current * 0.3}px)`;
      }
      requestAnimationFrame(animate);
    };

    window.addEventListener("scroll", onScroll);
    requestAnimationFrame(animate);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative h-fit w-full">
      <div ref={bgRef} className="absolute inset-0 z-0 w-full h-[20rem] md:h-[40rem]">
        <Image 
          src={`/projects/${projectKey}/parallax-background.jpg`}
          alt="Background" 
          fill 
          className="object-cover w-full"
        />
      </div>
      <div className="h-72 md:h-[26rem]"/>
      <div className="relative z-10">
        <Image 
          src={`/projects/${projectKey}/${projectKey}.png`} 
          alt="Foreground" 
          width={5000} 
          height={5000} 
          className="w-full h-auto"
        />
        <div className="bg-[#ebebeb] pb-[10vh] px-6 md:px-52 flex flex-col gap-20">
          <div className="grid grid-cols-1 gap-4">
            <SinglePhotoLayout image={description} />

            <TransitionLink href="/projects/unim8s-semester-2-2026/#gallery">
              <div className="w-full h-20 md:h-16 px-3 py-10 md:p-0 bg-white flex flex-col md:flex-row items-center justify-center rounded-lg md:gap-5 hover:bg-[#F5F5F5] transition-hover duration-500">
                <p className="text-[#303030] text-center font-phonk text-3xl text-wrap">{("Gallery").toUpperCase()}</p>
              </div>
            </TransitionLink>

            <TwoPhotoLayout images={[a, b]} />
            <ThreePhotoLayout images={[c, d, e]} />

            <ThreePhotoLayout images={[f, g, h]} />
            <ThreePhotoLayout images={[i, j, k]} />
            <TwoPhotoLayout images={[l, m]} />

            <ThreePhotoLayout images={[n, o, p]} />
            <TwoPhotoLayout images={[q, r]} />
            <SinglePhotoLayout image={s} />

            <TwoPhotoLayout images={[t, u]} />
            <TwoPhotoLayout images={[v, w]} />
            <ThreePhotoLayout images={[x, y, z]} />

            <TwoPhotoLayout images={[aa, ab]} />
            <ThreePhotoLayout images={[ac, ad, ae]} />
            <SinglePhotoLayout image={af} />
          </div>

          <div id="gallery" className="flex flex-col gap-10">
            <a 
              href="https://photos.app.goo.gl/cszDptcAQH2JVTom9" 
              className="w-full h-20 md:h-16"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-full h-full px-3 py-10 md:p-0 bg-white flex flex-col md:flex-row items-center justify-center rounded-lg md:gap-5 hover:bg-[#F5F5F5] transition-hover duration-500">
                <p className="text-[#303030] text-center font-phonk text-3xl text-wrap">{("Basketball").toUpperCase()}</p>
                <p className="text-xl text-[#303030] text-center font-phonk text-wrap">{("A B Grade").toUpperCase()}</p>
              </div>
            </a>
            <a 
              href="https://photos.app.goo.gl/RW7iqXqxWbjtAhKU9" 
              className="w-full h-20 md:h-16"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-full h-full px-3 py-10 md:p-0 bg-white flex flex-col md:flex-row items-center justify-center rounded-lg md:gap-5 hover:bg-[#F5F5F5] transition-hover duration-500">
                <p className="text-[#303030] text-center font-phonk text-3xl">{("Basketball").toUpperCase()}</p>
                <p className="text-xl text-[#303030] text-center font-phonk">{("C Grade").toUpperCase()}</p>
              </div>
            </a>
            <a 
              href="https://photos.app.goo.gl/Yhhr14hjkGFYMDxp9" 
              className="w-full h-20 md:h-16"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-full h-full px-3 py-10 md:p-0 bg-white flex flex-row items-center justify-center rounded-lg gap-3 md:gap-5 hover:bg-[#F5F5F5] transition-hover duration-500">
                <p className="text-[#303030] text-center font-phonk text-3xl">{("Football").toUpperCase()}</p>
              </div>
            </a>
            <a 
              href="https://photos.app.goo.gl/5BYCYAHWrhdee1db7" 
              className="w-full h-20 md:h-16"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-full h-full px-3 py-10 md:p-0 bg-white flex flex-row items-center justify-center rounded-lg gap-3 md:gap-5 hover:bg-[#F5F5F5] transition-hover duration-500">
                <p className="text-[#303030] text-center font-phonk text-3xl text-wrap">{("Volleyball").toUpperCase()}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
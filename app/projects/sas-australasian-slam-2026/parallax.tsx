"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import SinglePhotoLayout from "../single-photo-layout";
import TwoPhotoLayout from "../two-photo-layout";
import ThreePhotoLayout from "../three-photo-layout";
import { description, a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z, aa, ab, ac, ad, ae, af } from "./images";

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
        <div className="bg-[#ebebeb] grid grid-cols-1 gap-4 pb-[10vh] px-6 md:px-52">
          <SinglePhotoLayout image={description} />

          <TwoPhotoLayout images={[a, b]} />
          <ThreePhotoLayout images={[c, d, e]} />

          <ThreePhotoLayout images={[f, g, h]} />
          <SinglePhotoLayout image={i} />
          <TwoPhotoLayout images={[j, k]} />

          <ThreePhotoLayout images={[l, m, n]} />
          <ThreePhotoLayout images={[o, p, q]} />
          <TwoPhotoLayout images={[r, s]} />

          <ThreePhotoLayout images={[t, u, v]} />
          <TwoPhotoLayout images={[w, x]} />
          <SinglePhotoLayout image={y} />

          <ThreePhotoLayout images={[z, aa, ab]} />
          <ThreePhotoLayout images={[ac, ad, ae]} />
          <SinglePhotoLayout image={af} />
        </div>
      </div>
    </div>
  );
}
"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import SinglePhotoLayout from "../single-photo-layout";
import TwoPhotoLayout from "../two-photo-layout";
import ThreePhotoLayout from "../three-photo-layout";
import { description, a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z, aa, ab, ac, ad, ae, af, ag, ah, ai, aj, ak, al, am, an, ao, ap } from "./images";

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
        <div className="bg-[#d8d8d8] grid grid-cols-1 gap-4 pb-[10vh] px-6 md:px-52">
          <SinglePhotoLayout image={description} />

          <ThreePhotoLayout images={[a, b, c]} />
          <ThreePhotoLayout images={[d, e, f]} />

          <TwoPhotoLayout images={[g, h]} />
          <SinglePhotoLayout image={i} />
          <ThreePhotoLayout images={[j, k, l]} />

          <ThreePhotoLayout images={[m, n, o]} />
          <ThreePhotoLayout images={[p, q, r]} />
          <TwoPhotoLayout images={[s, t]} />

          <ThreePhotoLayout images={[u, v, w]} />
          <TwoPhotoLayout images={[x, y]} />
          <SinglePhotoLayout image={z} />

          <ThreePhotoLayout images={[aa, ab, ac]} />
          <ThreePhotoLayout images={[ad, ae, af]} />
          <TwoPhotoLayout images={[ag, ah]} />

          <SinglePhotoLayout image={ai} />
          <TwoPhotoLayout images={[aj, ak]} />
          <ThreePhotoLayout images={[al, am, an]} />

          <SinglePhotoLayout image={ao} />
          <SinglePhotoLayout image={ap} />
        </div>
      </div>
    </div>
  );
}
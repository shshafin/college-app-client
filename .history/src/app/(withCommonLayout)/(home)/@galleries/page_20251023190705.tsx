"use client";

import Image from "next/image";

interface GalleryImage {
  src: string;
  alt: string;
}

const galleryImages: GalleryImage[] = [
  { src: "/graduates/grad1.jpg", alt: "Graduates Group 1" },
  { src: "/graduates/grad2.jpg", alt: "Graduates Group 2" },
  { src: "/graduates/grad3.jpg", alt: "Graduates Group 3" },
  { src: "/graduates/grad4.jpg", alt: "Graduates Group 4" },
  { src: "/graduates/grad5.jpg", alt: "Graduates Group 5" },
  { src: "/graduates/grad6.jpg", alt: "Graduates Group 6" },
];

export default function CollegeGallery() {
  return (
   <Container
  );
}

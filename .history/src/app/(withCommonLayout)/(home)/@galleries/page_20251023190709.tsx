"use client";

import Container from "@/components/ui/Container";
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
    <Container>
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-purple-700 mb-12">
            Graduate Gallery
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </Container>
  );
}

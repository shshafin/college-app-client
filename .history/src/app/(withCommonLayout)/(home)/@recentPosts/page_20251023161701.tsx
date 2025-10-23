"use client";

import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";

interface CollegeCardProps {
  id: string;
  name: string;
  image: string;
  admissionDates: string;
  events: string[];
  research: string;
  sports: string[];
}

const collegeData: CollegeCardProps[] = [
  {
    id: "1",
    name: "Harvard University",
    image: "/harvard.jpg",
    admissionDates: "Jan 10 - Mar 20",
    events: ["Orientation", "Tech Fest"],
    research: "AI and Robotics",
    sports: ["Basketball", "Soccer"],
  },
  {
    id: "2",
    name: "Stanford University",
    image: "/stanford.jpg",
    admissionDates: "Feb 5 - Apr 15",
    events: ["Cultural Fest", "Hackathon"],
    research: "Biotechnology",
    sports: ["Swimming", "Tennis"],
  },
  {
    id: "3",
    name: "MIT",
    image: "/mit.jpg",
    admissionDates: "Mar 1 - May 10",
    events: ["Innovation Day", "Coding Challenge"],
    research: "Quantum Computing",
    sports: ["Football", "Track & Field"],
  },
];

export default function CollegeCardsSection() {
  return (
    <Container>
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="mb-8 text-3xl font-bold text-center">Top Colleges</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {collegeData.map((college) => (
              <div
                key={college.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
                <div className="relative h-48 w-full">
                  <Image
                    src={college.image}
                    alt={college.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="p-6 flex flex-col gap-3">
                  <h3 className="text-xl font-semibold">{college.name}</h3>
                  <p>
                    <span className="font-medium">Admission:</span>{" "}
                    {college.admissionDates}
                  </p>
                  <p>
                    <span className="font-medium">Events:</span>{" "}
                    {college.events.join(", ")}
                  </p>
                  <p>
                    <span className="font-medium">Research:</span>{" "}
                    {college.research}
                  </p>
                  <p>
                    <span className="font-medium">Sports:</span>{" "}
                    {college.sports.join(", ")}
                  </p>
                  <Link
                    href={`/college/${college.id}`}
                    className="mt-3 inline-block rounded-md bg-linear-to-r from-purple-600 to-indigo-600 px-4 py-2 text-white font-semibold text-center hover:opacity-90 transition">
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Container>
  );
}

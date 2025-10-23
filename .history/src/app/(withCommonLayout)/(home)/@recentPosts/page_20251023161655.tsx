"use client";

import Link from "next/link";
import Image from "next/image";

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
   <Container
  );
}

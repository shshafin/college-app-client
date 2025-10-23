/* eslint-disable @next/next/no-img-element */
"use client";

import { useParams } from "next/navigation";
import { useGetCollegeById } from "@/hooks/college.hook";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Calendar, Star, Trophy, Book } from "lucide-react";

export default function CollegePage() {
  const params = useParams();
  const { id } = params;

  const { data, isLoading, error } = useGetCollegeById(id as any);

  if (isLoading) return <p className="text-center py-20">Loading...</p>;
  if (error)
    return (
      <p className="text-center py-20 text-red-500">Failed to load college</p>
    );

  const college = data?.data;

  if (!college) return <p className="text-center py-20">College not found</p>;

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-purple-700 mb-4">
        {college.collegeName}
      </h1>

      <div className="relative h-64 w-full mb-6">
        <img
          src={`${college.image}`}
          alt={college.collegeName}
          className="object-cover w-full h-full"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <Badge className="flex items-center gap-1">
          <Calendar size={14} /> {college.admissionDate}
        </Badge>
        <Badge className="flex items-center gap-1">
          <Trophy size={14} /> {college.sports[0].split(",").join(", ")}
        </Badge>
        <Badge className="flex items-center gap-1">
          <Book size={14} /> {college.numberOfResearch} Research
        </Badge>
        <Badge className="flex items-center gap-1">
          <Star size={14} /> {college.rating.toFixed(1)}
        </Badge>
      </div>

      <p className="text-gray-600 text-base mb-6">
        <span className="font-medium">Events:</span>{" "}
        {college.events[0].split(",").join(", ")}
      </p>

      <Link href="/@colleges">
        <Button className="bg-purple-600 text-white hover:bg-purple-700 cursor-pointer">
          Back to Colleges
        </Button>
      </Link>
    </div>
  );
}

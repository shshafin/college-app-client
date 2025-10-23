/* eslint-disable @next/next/no-img-element */
"use client";

import Container from "@/components/ui/Container";
import Link from "next/link";
import { useGetColleges } from "@/hooks/college.hook";
import { envConfig } from "@/config/envConfig";
import CollegesLoading from "./loading";

// ShadCN Components
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Icons
import { Calendar, Star, Trophy, Book } from "lucide-react";

export default function Colleges() {
  const { data, isLoading, error } = useGetColleges();

  if (isLoading) return <CollegesLoading />;

  if (error)
    return (
      <div className="text-center py-20 text-red-500">
        Failed to load colleges
      </div>
    );

  const colleges = data?.data || [];

  return (
    <Container>
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="mb-12 text-4xl font-bold text-center text-purple-700">
            Top Colleges
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {colleges.map((college: any) => (
              <Card
                key={college._id}
                className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                {/* College Image */}
                <div className="relative h-52 w-full">
                  <img
                    src={`${envConfig.base_Url}${college.image}`}
                    alt={college.collegeName}
                    className="object-cover w-full h-full"
                  />
                </div>

                <CardContent className="flex flex-col gap-3">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {college.collegeName}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="secondary"
                      className="flex items-center gap-1">
                      <Calendar size={16} /> {college.admissionDate}
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="flex items-center gap-1">
                      <Trophy size={16} />{" "}
                      {college.sports[0].split(",").join(", ")}
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="flex items-center gap-1">
                      <Book size={16} /> {college.numberOfResearch} Research
                      Papers
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="flex items-center gap-1">
                      <Star size={16} /> {college.rating.toFixed(1)}
                    </Badge>
                  </div>

                  <p className="text-gray-600">
                    <span className="font-medium">Events:</span>{" "}
                    {college.events[0].split(",").join(", ")}
                  </p>
                </CardContent>

                <CardFooter>
                  <Link
                    href={`/college/${college._id}`}
                    className="w-full">
                    <Button className="w-full bg-linear-to-r from-purple-600 to-indigo-600 text-white hover:opacity-90">
                      View Details
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Container>
  );
}

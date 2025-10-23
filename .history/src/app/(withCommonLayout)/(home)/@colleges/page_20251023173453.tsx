/* eslint-disable @next/next/no-img-element */
"use client";

import Container from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { useGetColleges } from "@/hooks/college.hook";
import { envConfig } from "@/config/envConfig";
import CollegesLoading from "./loading";

export default function Colleges() {
  const { data, isLoading, error } = useGetColleges();

  if (isLoading) {
    return <CollegesLoading />;
  }

  if (error) {
    return (
      <div className="text-center py-20 text-red-500">
        Failed to load colleges
      </div>
    );
  }

  const colleges = data?.data || [];
  console.log(colleges);

  return (
    <Container>
      <section className="py-16 ">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="mb-8 text-3xl font-bold text-center">Top Colleges</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {colleges.map((college: any) => (
              <div
                key={college._id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
                <div className="relative h-48 w-full">
                  <img
                    src={`${envConfig.base_Url}${college.image}`}
                    alt={college.collegeName}
                    className="object-cover w-full h-full"
                  />
                </div>

                <div className="p-6 flex flex-col gap-2">
                  <h3 className="text-xl font-semibold">
                    {college.collegeName}
                  </h3>
                  <p>
                    <span className="font-medium">Admission:</span>{" "}
                    {college.admissionDate}
                  </p>
                  <p>
                    <span className="font-medium">Events:</span>{" "}
                    {college.events[0].split(",").join(", ")}
                  </p>
                  <p>
                    <span className="font-medium">Research Papers:</span>{" "}
                    {college.numberOfResearch}
                  </p>
                  <p>
                    <span className="font-medium">Sports:</span>{" "}
                    {college.sports[0].split(",").join(", ")}
                  </p>
                  <p>
                    <span className="font-medium">Rating:</span>{" "}
                    {college.rating.toFixed(1)}
                  </p>

                  <Link
                    href={`/college/${college._id}`}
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

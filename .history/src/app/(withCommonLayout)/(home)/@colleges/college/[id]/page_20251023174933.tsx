/* eslint-disable @next/next/no-img-element */
import { envConfig } from "@/config/envConfig";

interface CollegeProps {
  params: { id: string };
}

export default async function CollegePage({ params }: CollegeProps) {
  const { id } = params;
  

  // Fetch college data from your API
  const res = await fetch(`${envConfig.base_Url}/colleges/${id}`);
  const data = await res.json();
  const college = data?.data;

  if (!college) {
    return <p className="text-center py-20">College not found</p>;
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-purple-700 mb-4">
        {college.collegeName}
      </h1>

      <img
        src={`${envConfig.base_Url}${college.image}`}
        alt={college.collegeName}
        className="w-full h-64 object-cover mb-6"
      />

      <p>
        <strong>Admission Date:</strong> {college.admissionDate}
      </p>
      <p>
        <strong>Sports:</strong> {college.sports[0].split(",").join(", ")}
      </p>
      <p>
        <strong>Research Papers:</strong> {college.numberOfResearch}
      </p>
      <p>
        <strong>Rating:</strong> {college.rating.toFixed(1)}
      </p>
      <p>
        <strong>Events:</strong> {college.events[0].split(",").join(", ")}
      </p>
    </div>
  );
}

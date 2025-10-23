/* eslint-disable @next/next/no-img-element */
"use client";

import { useParams } from "next/navigation";
import { useGetCollegeById } from "@/hooks/college.hook";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Calendar, Star, Trophy, Book } from "lucide-react";
import { envConfig } from "@/config/envConfig";
// import { FxForm, FxSelect, FxTextArea } from "@/components/fx-form";
import { useAddReview } from "@/hooks/review.hook";
import { useState } from "react";

export default function CollegePage() {
  const params = useParams();
  const { id } = params;
  const { data, isLoading, error, refetch } = useGetCollegeById(id as any);
  const addReviewMutation = useAddReview();

  const [submitting, setSubmitting] = useState(false);

  if (isLoading) return <p className="text-center py-20">Loading...</p>;
  if (error)
    return (
      <p className="text-center py-20 text-red-500">Failed to load college</p>
    );

  const college = data.data;

  if (!college) return <p className="text-center py-20">College not found</p>;

  const handleAddReview = async (formData: any) => {
    try {
      setSubmitting(true);
      await addReviewMutation.mutateAsync({
        collegeId: id,
        rating: Number(formData.rating),
        comment: formData.comment,
      });
      refetch(); // Refresh college data to show new review
      setSubmitting(false);
      alert("Review submitted successfully!");
    } catch (err: any) {
      setSubmitting(false);
      alert(err.message || "Failed to submit review");
    }
  };

  return (
    <div className="max-w-5xl mx-auto pt-28 px-4">
      {/* College Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-purple-700 mb-4">
          {college.collegeName}
        </h1>
        <div className="relative h-64 w-full mb-6">
          <img
            src={`${envConfig.base_Url}${college.image}`}
            alt={college.collegeName}
            className="object-cover w-full h-full rounded-md shadow-md"
          />
        </div>

        <div className="flex flex-wrap gap-3 mb-4">
          <Badge className="flex items-center gap-1 text-sm">
            <Calendar size={14} /> {college.admissionDate}
          </Badge>
          <Badge className="flex items-center gap-1 text-sm">
            <Trophy size={14} /> {college.sports[0].split(",").join(", ")}
          </Badge>
          <Badge className="flex items-center gap-1 text-sm">
            <Book size={14} /> {college.numberOfResearch} Research
          </Badge>
          <Badge className="flex items-center gap-1 text-sm">
            <Star size={14} /> {college.rating.toFixed(1)}
          </Badge>
        </div>

        <p className="text-gray-600 text-base mb-6">
          <span className="font-medium">Events:</span>{" "}
          {college.events[0].split(",").join(", ")}
        </p>
      </div>

      {/* Reviews Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">
          Reviews ({college.reviews.length})
        </h2>
        <div className="flex flex-col gap-4 mb-6">
          {college.reviews.map((review: any) => (
            <div
              key={review._id}
              className="border p-4 rounded-md shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">
                  Rating: {review.rating.toFixed(1)}
                </span>
                <span className="text-gray-400 text-sm">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>

        {/* Add Review Form */}
        <div className="border-t pt-6">
          <h3 className="text-xl font-semibold mb-4">Add a Review</h3>
          <FxForm
            onSubmit={handleAddReview}
            defaultValues={{ rating: "", comment: "" }}>
            <FxSelect
              name="rating"
              label="Rating"
              placeholder="Select rating"
              options={[
                { label: "1", value: "1" },
                { label: "2", value: "2" },
                { label: "3", value: "3" },
                { label: "4", value: "4" },
                { label: "5", value: "5" },
              ]}
            />
            <FxTextArea
              name="comment"
              label="Comment"
              placeholder="Write your review..."
            />
            <Button
              type="submit"
              className="bg-purple-600 text-white hover:bg-purple-700 mt-4"
              disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Review"}
            </Button>
          </FxForm>
        </div>
      </div>

      {/* Back Button */}
      <div className="text-center mb-12">
        <Link href="/college">
          <Button className="bg-purple-600 text-white hover:bg-purple-700 cursor-pointer px-6 py-2">
            Back to Colleges
          </Button>
        </Link>
      </div>
    </div>
  );
}

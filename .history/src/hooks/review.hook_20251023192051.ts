import { getCollegeById } from "@/services/CollegeService";
import { myCollegeReviews } from "@/services/ReviewService";
import { useQuery } from "@tanstack/react-query";

export const useGetCollegeReviewsById = (id: string) => {
  return useQuery({
    queryKey: ["GET_COLLEGES", id],
    queryFn: async () => await getCollegeById(id),
  });
};

export const useGetReviews = (collegeId: string) => {
  return useQuery({
    queryKey: ["GET_REVIEWS", collegeId],
    queryFn: async () => await myCollegeReviews(collegeId),
  });
};

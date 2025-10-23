import { myCollegeReviews } from "@/services/ReviewService";
import { useQuery } from "@tanstack/react-query";

export const useGetReviews = (collegeId: string) => {
  return useQuery({
    queryKey: ["GET_REVIEWS", collegeId],
    queryFn: async () => await myCollegeReviews(collegeId),
  });
};

export const useAddReview = () => {
  return useQuery({
    queryKey: ["ADD_REVIEW"],
    queryFn: async () => {},
  });
};


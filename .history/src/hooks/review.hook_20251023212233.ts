import { allReviews, myCollegeReviews } from "@/services/ReviewService";
import { useQuery } from "@tanstack/react-query";

export const useGetReviews = (collegeId: string) => {
  return useQuery({
    queryKey: ["GET_REVIEWS", collegeId],
    queryFn: async () => await myCollegeReviews(collegeId),
  });
};

export const useAddReview = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addReview,
    onSuccess: () => {
      queryClient.invalidateQueries(["GET_COLLEGE"]); // refresh college data
    },
  });
};

export const useGetAllReviews = () => {
  return useQuery({
    queryKey: ["GET_ALL_REVIEWS"],
    queryFn: async () => await allReviews(),
  });
};

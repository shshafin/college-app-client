import { getCollegeById, } from "@/services/CollegeService";
import { useQuery } from "@tanstack/react-query";



export const useGetCollegeReviewById = (id: string) => {
  return useQuery({
    queryKey: ["GET_COLLEGES", id],
    queryFn: async () => await getCollegeById(id),
  });
};

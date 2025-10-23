import { getColleges } from "@/services/CollegeService";
import { useQuery } from "@tanstack/react-query";

export const useGetColleges = () => {
  return useQuery({
    queryKey: ["GET_COLLEGES"],
    queryFn: async () => await getColleges(),
  });
};

export const useGetCollegeById = (id: string) => {
    return useQuery({    
        queryKey: ["GET_COLLEGES_BY_ID", id],
        queryFn: async () => await getCollegeById(id),
      });
}   
import { useQuery } from "@tanstack/react-query";


export const useGetCategories = () => {
  return useQuery({
    queryKey: ["GET_COLLEGES"],
    queryFn: async () => await getCategories(),
  });
};

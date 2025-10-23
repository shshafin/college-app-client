import {
  createAdmission,

} from "@/services/admission.service";
import { getMyAdmissions } from "@/services/AdmissionService";
import { useMutation, useQuery } from "@tanstack/react-query";

// 🔹 Get all admissions of the logged-in user
export const useGetMyAdmissions = () => {
  return useQuery({
    queryKey: ["GET_MY_ADMISSIONS"],
    queryFn: async () => await getMyAdmissions(),
  });
};

// 🔹 Get admission by ID
export const useGetAdmissionById = (id: string) => {
  return useQuery({
    queryKey: ["GET_ADMISSION_BY_ID", id],
    queryFn: async () => await getAdmissionById(id),
    enabled: !!id, // prevent query if id is undefined
  });
};

// 🔹 Create a new admission
export const useCreateAdmission = () => {
  return useMutation({
    mutationFn: async (formData: FormData) => await createAdmission(formData),
  });
};

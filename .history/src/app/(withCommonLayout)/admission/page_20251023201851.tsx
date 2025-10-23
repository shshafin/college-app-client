"use client";

import FXForm from "@/components/form/FXForm";
import { useCreateAdmission } from "@/hooks/admission.hook";
import { useGetColleges } from "@/hooks/college.hook";
import { Controller, useFormContext } from "react-hook-form";
import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import FXSelect from "@/components/form/FXSelect";
import FXDatePicker from "@/components/form/FXDatePicker";
import FXTextArea from "@/components/form/FXTextArea";

export default function AdmissionPage() {
  const { data: colleges } = useGetColleges();
  const { mutateAsync: createAdmission, isPending } = useCreateAdmission();
  const [preview, setPreview] = useState<string | null>(null);

  const handleSubmit = async (data: any) => {
    try {
      // Debug log to see what data we're receiving
      console.log("Form data received:", data);

      // Validate collegeId exists and is valid
      if (!data.collegeId) {
        toast.error("Please select a college");
        return;
      }

      const formData = new FormData();

      // Append all fields to FormData
      Object.keys(data).forEach((key) => {
        if (key === "image" && data.image?.[0]) {
          // Handle image file
          formData.append("image", data.image[0]);
        } else if (key === "dateOfBirth" && data[key]) {
          // Handle date - convert to ISO string if needed
          const date =
            data[key] instanceof Date ? data[key].toISOString() : data[key];
          formData.append(key, date);
        } else if (
          data[key] !== undefined &&
          data[key] !== null &&
          data[key] !== ""
        ) {
          // Append other fields only if they have values
          formData.append(key, data[key].toString());
        }
      });

      // Debug: Log what's being sent
      console.log("FormData contents:");
      for (const [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }

      await createAdmission(formData);
      toast.success("Admission submitted successfully!");
      setPreview(null);
    } catch (err: any) {
      console.error("Submission error:", err);
      toast.error(err.message || "Failed to submit admission");
    }
  };

  return (
    <div className="max-w-3xl mx-auto pb-10 pt-24 px-4">
      <h1 className="text-3xl font-semibold text-center text-purple-700 mb-8">
        College Admission Form
      </h1>

      <div className="bg-white shadow-lg rounded-2xl p-6 md:p-10">
        <FXForm onSubmit={handleSubmit}>
          <AdmissionFormFields
            colleges={colleges?.data || []}
            preview={preview}
            setPreview={setPreview}
            isPending={isPending}
          />
        </FXForm>
      </div>
    </div>
  );
}

function AdmissionFormFields({
  colleges,
  preview,
  setPreview,
  isPending,
}: {
  colleges: any[];
  preview: string | null;
  setPreview: (url: string | null) => void;
  isPending: boolean;
}) {
  const { register, control } = useFormContext();

  return (
    <div className="space-y-6">
      {/* College & Subject */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Controller
          name="collegeId"
          control={control}
          rules={{ required: "Please select a college" }}
          render={({ field, fieldState: { error } }) => (
            <div>
              <FXSelect
                {...field}
                label="Select College"
                options={colleges.map((college: any) => ({
                  label: college.collegeName,
                  value: college._id,
                }))}
              />
              {error && (
                <p className="text-red-500 text-sm mt-1">{error.message}</p>
              )}
            </div>
          )}
        />

        <Controller
          name="subject"
          control={control}
          rules={{ required: "Please select a subject" }}
          render={({ field, fieldState: { error } }) => (
            <div>
              <FXSelect
                {...field}
                label="Select Subject"
                options={[
                  { label: "Computer Science", value: "Computer Science" },
                  { label: "Business Studies", value: "Business Studies" },
                  {
                    label: "Mechanical Engineering",
                    value: "Mechanical Engineering",
                  },
                  { label: "Medical", value: "Medical" },
                ]}
              />
              {error && (
                <p className="text-red-500 text-sm mt-1">{error.message}</p>
              )}
            </div>
          )}
        />
      </div>

      {/* Personal Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <input
            {...register("candidateName", { required: "Name is required" })}
            placeholder="Candidate Name"
            className="border p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>
        <div>
          <input
            {...register("candidateEmail", {
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address",
              },
            })}
            placeholder="Email"
            type="email"
            className="border p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>
        <div>
          <input
            {...register("candidatePhone", {
              required: "Phone number is required",
            })}
            placeholder="Phone Number"
            className="border p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>
        <FXDatePicker
          name="dateOfBirth"
          label="Date of Birth"
        />
      </div>

      <FXTextArea
        name="address"
        label="Address"
      />

      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium mb-2">Profile Image</label>
        <input
          type="file"
          accept="image/*"
          {...register("image", { required: "Profile image is required" })}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) setPreview(URL.createObjectURL(file));
          }}
          className="border p-2 rounded-md w-full cursor-pointer"
        />
        {preview && (
          <div className="mt-3 flex justify-center">
            <Image
              src={preview}
              alt="Preview"
              width={120}
              height={120}
              className="rounded-lg border object-cover"
            />
          </div>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2.5 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
        {isPending ? "Submitting..." : "Submit Admission"}
      </button>
    </div>
  );
}

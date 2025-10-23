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
      const formData = new FormData();

      Object.keys(data).forEach((key) => {
        if (key === "image" && data.image?.[0]) {
          formData.append("image", data.image[0]);
        } else if (key === "collegeId" && data.collegeId) {
          // ensure collegeId is the _id string, not the label
          formData.append("collegeId", data.collegeId);
        }
        if (key === "dateOfBirth" && data.dateOfBirth) {
          // convert Date object to YYYY-MM-DD string
          const dob = new Date(data.dateOfBirth);
          formData.append("dateOfBirth", dob.toISOString().split("T")[0]);
        } else if (data[key] !== undefined && data[key] !== null) {
          formData.append(key, data[key]);
        }
      });

      await createAdmission(formData);
      toast.success("Admission submitted successfully!");
      setPreview(null);
    } catch (err: any) {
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
          render={({ field }) => (
            <FXSelect
              {...field}
              label="Select College"
              options={colleges.map((college: any) => ({
                label: college.collegeName,
                value: college._id,
              }))}
              onChange={(selected: any) => {
                // selected should be one object, not array
                field.onChange(selected.value);
              }}
              isMulti={false} // <-- important: make sure this is false
            />
          )}
        />

        <Controller
          name="subject"
          control={control}
          render={({ field }) => (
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
          )}
        />
      </div>

      {/* Personal Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input
          {...register("candidateName", { required: true })}
          placeholder="Candidate Name"
          className="border p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <input
          {...register("candidateEmail", { required: true })}
          placeholder="Email"
          type="email"
          className="border p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <input
          {...register("candidatePhone", { required: true })}
          placeholder="Phone Number"
          className="border p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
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
          {...register("image", { required: true })}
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
        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2.5 rounded-lg transition duration-300">
        {isPending ? "Submitting..." : "Submit Admission"}
      </button>
    </div>
  );
}

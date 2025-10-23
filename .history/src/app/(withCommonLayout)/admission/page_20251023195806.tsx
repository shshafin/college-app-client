"use client";

import FXForm from "@/components/form/FXForm";
import { useCreateAdmission } from "@/hooks/admission.hook";
import { useGetColleges } from "@/hooks/college.hook";
import { useFormContext } from "react-hook-form";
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
        } else {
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
    <div className="max-w-3xl mx-auto h-screen pt-24">
      <h1 className="text-3xl font-semibold text-center text-purple-700 mb-8">
        College Admission Form
      </h1>

      <FXForm onSubmit={handleSubmit}>
        <AdmissionFormFields
          colleges={colleges?.data || []}
          preview={preview}
          setPreview={setPreview}
          isPending={isPending}
        />
      </FXForm>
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
  const { register } = useFormContext();

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FXSelect
          name="collegeId"
          label="Select College"
          options={colleges.map((college: any) => ({
            label: college.collegeName,
            value: college._id,
          }))}
        />

        <FXSelect
          name="subject"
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

        <input
          {...register("candidateName", { required: true })}
          placeholder="Candidate Name"
          className="border p-2 rounded-md w-full"
        />
        <input
          {...register("candidateEmail", { required: true })}
          placeholder="CandidEmail"
          type="email"
          className="border p-2 rounded-md w-full"
        />
        <input
          {...register("candidatePhone", { required: true })}
          placeholder="Phone"
          className="border p-2 rounded-md w-full"
        />

        <FXDatePicker
          name="dateOfBirth"
          label="Date of Birth"
        />
        <FXTextArea
          name="address"
          label="Address"
        />
      </div>

      <div className="mt-6">
        <label className="block text-sm font-medium mb-1">Profile Image</label>
        <input
          type="file"
          accept="image/*"
          {...register("image", { required: true })}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) setPreview(URL.createObjectURL(file));
          }}
        />
        {preview && (
          <Image
            src={preview}
            alt="Preview"
            width={100}
            height={100}
            className="mt-2 rounded-md object-cover"
          />
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="mt-8 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg w-full">
        {isPending ? "Submitting..." : "Submit Admission"}
      </button>
    </>
  );
}

"use client";

import FxForm from "@/components/form/FxForm";
import FxDatePicker from "@/components/form/FxDatePicker";
import FxSelect from "@/components/form/FxSelect";
import FxTextArea from "@/components/form/FxTextArea";
import { useCreateAdmission } from "@/hooks/admission.hook";
import { useGetColleges } from "@/hooks/college.hook";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useState } from "react";
import Image from "next/image";

export default function AdmissionPage() {
  const { data: colleges } = useGetColleges();
  const { mutateAsync: createAdmission, isPending } = useCreateAdmission();
  const [preview, setPreview] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      candidateName: "",
      candidateEmail: "",
      candidatePhone: "",
      subject: "",
      address: "",
      dateOfBirth: "",
      collegeId: "",
      image: null,
    },
  });

  const handleSubmit = async (data: any) => {
    try {
      const formData = new FormData();
      Object.keys(data).forEach((key) => {
        if (key === "image") {
          if (data.image?.[0]) {
            formData.append("image", data.image[0]);
          }
        } else {
          formData.append(key, data[key]);
        }
      });

      await createAdmission(formData);
      toast.success("Admission submitted successfully!");
      form.reset();
      setPreview(null);
    } catch (err: any) {
      toast.error(err.message || "Failed to submit admission");
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className="text-3xl font-semibold text-center text-purple-700 mb-8">
        College Admission Form
      </h1>

      <FxForm
        form={form}
        onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FxSelect
            name="collegeId"
            label="Select College"
            options={
              colleges?.data?.map((college: any) => ({
                label: college.collegeName,
                value: college._id,
              })) || []
            }
          />

          <FxSelect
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

          <FxDatePicker
            name="dateOfBirth"
            label="Date of Birth"
          />
          <FxTextArea
            name="address"
            label="Address"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <input
            {...form.register("candidateName", { required: true })}
            placeholder="Candidate Name"
            className="border p-2 rounded-md w-full"
          />
          <input
            {...form.register("candidateEmail", { required: true })}
            placeholder="Email"
            type="email"
            className="border p-2 rounded-md w-full"
          />
          <input
            {...form.register("candidatePhone", { required: true })}
            placeholder="Phone"
            className="border p-2 rounded-md w-full"
          />

          <div>
            <label className="block text-sm font-medium mb-1">
              Profile Image
            </label>
            <input
              type="file"
              accept="image/*"
              {...form.register("image", { required: true })}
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
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="mt-8 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg w-full">
          {isPending ? "Submitting..." : "Submit Admission"}
        </button>
      </FxForm>
    </div>
  );
}

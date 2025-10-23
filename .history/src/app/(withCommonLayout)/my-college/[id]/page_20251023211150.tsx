/* eslint-disable @next/next/no-img-element */
// app/admission/[id]/page.tsx
"use client";

import { useParams } from "next/navigation";
import Container from "@/components/ui/Container";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, Mail, Phone, Home } from "lucide-react";
import Image from "next/image";
import { useGetAdmissionById } from "@/hooks/admission.hook";
import { envConfig } from "@/config/envConfig";

export default function AdmissionPage() {
  const params = useParams();
  const admissionId = params?.id as string;

  const { data, isLoading, error } = useGetAdmissionById(admissionId);

  if (isLoading)
    return (
      <div className="py-20 text-center text-gray-500">
        Loading admission...
      </div>
    );

  if (error)
    return (
      <div className="py-20 text-center text-red-500">
        Failed to load admission
      </div>
    );

  const admission = data?.data;
  console.log(admission.image);
  return (
    <Container>
      <div className="py-12 max-w-4xl mx-auto">
        <Card className="shadow-md border-none">
          <CardHeader className="flex flex-col items-center gap-4">
            <CardTitle className="text-2xl font-bold text-center">
              {admission.candidateName}
            </CardTitle>
            <Image
              src={`${envConfig.base_Url}${admission.image}`}
              alt={admission.candidateName}
              width={150}
              height={150}
              className="rounded-full object-cover h-60 w-60"
            />
            <img
              src={`${envConfig.base_Url}${admission.image}`}
              alt={admission.candidateName}
              className="object-cover w-full h-full"
            />
          </CardHeader>

          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div className="flex flex-col gap-2">
              <Badge className="flex items-center gap-2">
                <User size={16} /> Name
              </Badge>
              <p>{admission.candidateName}</p>

              <Badge className="flex items-center gap-2">
                <Mail size={16} /> Email
              </Badge>
              <p>{admission.candidateEmail}</p>

              <Badge className="flex items-center gap-2">
                <Phone size={16} /> Phone
              </Badge>
              <p>{admission.candidatePhone}</p>
            </div>

            <div className="flex flex-col gap-2">
              <Badge className="flex items-center gap-2">
                <Calendar size={16} /> Date of Birth
              </Badge>
              <p>{admission.dateOfBirth}</p>

              <Badge className="flex items-center gap-2">
                <Home size={16} /> Address
              </Badge>
              <p>{admission.address}</p>

              <Badge className="flex items-center gap-2">🎓 College</Badge>
              <p>{admission.collegeId.collegeName}</p>
            </div>
          </CardContent>

          <CardFooter className="mt-4">
            <p className="text-sm text-gray-500">
              Admission created at:{" "}
              {new Date(admission.createdAt).toLocaleString()}
            </p>
          </CardFooter>
        </Card>
      </div>
    </Container>
  );
}

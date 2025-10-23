/* eslint-disable @next/next/no-img-element */
"use client";

import Container from "@/components/ui/Container";
import { useGetMyAdmissions } from "@/hooks/admission.hook";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar, Badge, User, Mail, Phone, Home } from "lucide-react";
import { envConfig } from "@/config/envConfig";

export default function MyColleges() {
  const { data, isLoading, error } = useGetMyAdmissions();

  if (isLoading)
    return (
      <Container>
        <p className="text-center py-20 text-gray-500">Loading...</p>
      </Container>
    );

  if (error)
    return (
      <Container>
        <p className="text-center py-20 text-red-500">
          Failed to load your colleges
        </p>
      </Container>
    );

  const admissions = data?.data || [];

  if (admissions.length === 0)
    return (
      <Container>
        <p className="text-center py-20 text-gray-500">
          You have no admissions yet.
        </p>
      </Container>
    );

  // Get the latest admission based on createdAt
  const latestAdmission = admissions.sort(
    (a: any, b: any) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )[0];

  return (
    <Container>
      <div className="py-12 max-w-4xl mx-auto">
        <Card className="shadow-md border-none">
          <CardHeader className="flex flex-col items-center gap-4">
            <CardTitle className="text-2xl font-bold text-center">
              {latestAdmission.candidateName}
            </CardTitle>
            <img
              src={`${envConfig.base_Url}${latestAdmission.image}`}
              alt={latestAdmission.candidateName}
              className="object-cover w-32 h-32 rounded-full border-2 border-purple-600 shadow-md"
            />
          </CardHeader>

          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div className="flex flex-col gap-2">
              <Badge className="flex items-center gap-2">
                <User size={16} /> Name
              </Badge>
              <p>{latestAdmission.candidateName}</p>

              <Badge className="flex items-center gap-2">
                <Mail size={16} /> Email
              </Badge>
              <p>{latestAdmission.candidateEmail}</p>

              <Badge className="flex items-center gap-2">
                <Phone size={16} /> Phone
              </Badge>
              <p>{latestAdmission.candidatePhone}</p>
            </div>

            <div className="flex flex-col gap-2">
              <Badge className="flex items-center gap-2">
                <Calendar size={16} /> Date of Birth
              </Badge>
              <p>{latestAdmission.dateOfBirth}</p>

              <Badge className="flex items-center gap-2">
                <Home size={16} /> Address
              </Badge>
              <p>{latestAdmission.address}</p>

              <Badge className="flex items-center gap-2">🎓 College</Badge>
              <p>{latestAdmission.collegeId.collegeName}</p>
            </div>
          </CardContent>

          <CardFooter className="mt-4">
            <p className="text-sm text-gray-500">
              Admission created at:{" "}
              {new Date(latestAdmission.createdAt).toLocaleString()}
            </p>
          </CardFooter>
        </Card>
      </div>
    </Container>
  );
}

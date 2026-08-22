import rawSchemes from "@/data/schemes.json";
import rawStudents from "@/data/mock-students.json";
import type { Scheme } from "@/types/scheme";
import type { StudentProfile } from "@/types/student";

export const schemes = rawSchemes as Scheme[];
export const students = rawStudents as StudentProfile[];

export function findScheme(id: string): Scheme {
  const scheme = schemes.find((item) => item.id === id);

  if (!scheme) {
    throw new Error(`Missing test scheme: ${id}`);
  }

  return scheme;
}

export function findStudent(id: string): StudentProfile {
  const student = students.find((item) => item.id === id);

  if (!student) {
    throw new Error(`Missing test student: ${id}`);
  }

  return student;
}

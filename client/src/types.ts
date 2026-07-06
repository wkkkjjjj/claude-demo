export type StudentStatus = 'active' | 'inactive' | 'graduated' | 'suspended';

export interface Student {
  _id: string;
  studentNo: string;
  name: string;
  gender: 'male' | 'female' | 'other';
  age: number;
  major: string;
  className: string;
  email: string;
  phone?: string;
  status: StudentStatus;
  enrollmentDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudentPayload {
  studentNo: string;
  name: string;
  gender: 'male' | 'female' | 'other';
  age: number;
  major: string;
  className: string;
  email: string;
  phone?: string;
  status: StudentStatus;
  enrollmentDate: string;
}

export interface StudentListResponse {
  data: Student[];
  total: number;
}

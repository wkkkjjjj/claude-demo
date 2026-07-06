import axios from 'axios';
import type { Student, StudentListResponse, StudentPayload, StudentStatus } from './types';

const http = axios.create({
  baseURL: '/api',
  timeout: 10000
});

export async function fetchStudents(params: { search?: string; status?: StudentStatus | '' }) {
  const response = await http.get<StudentListResponse>('/students', { params });
  return response.data;
}

export async function createStudent(payload: StudentPayload) {
  const response = await http.post<Student>('/students', payload);
  return response.data;
}

export async function updateStudent(id: string, payload: StudentPayload) {
  const response = await http.put<Student>(`/students/${id}`, payload);
  return response.data;
}

export async function deleteStudent(id: string) {
  await http.delete(`/students/${id}`);
}

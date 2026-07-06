<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { createStudent, deleteStudent, fetchStudents, updateStudent } from './api';
import type { Student, StudentPayload, StudentStatus } from './types';

const emptyForm = (): StudentPayload => ({
  studentNo: '',
  name: '',
  gender: 'male',
  age: 18,
  major: '',
  className: '',
  email: '',
  phone: '',
  status: 'active',
  enrollmentDate: new Date().toISOString().slice(0, 10)
});

const students = ref<Student[]>([]);
const total = ref(0);
const loading = ref(false);
const saving = ref(false);
const error = ref('');
const search = ref('');
const status = ref<StudentStatus | ''>('');
const editingId = ref<string | null>(null);
const form = reactive<StudentPayload>(emptyForm());

const isEditing = computed(() => Boolean(editingId.value));

function resetForm() {
  Object.assign(form, emptyForm());
  editingId.value = null;
}

async function loadStudents() {
  loading.value = true;
  error.value = '';

  try {
    const result = await fetchStudents({ search: search.value, status: status.value });
    students.value = result.data;
    total.value = result.total;
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to load students.';
  } finally {
    loading.value = false;
  }
}

async function submitForm() {
  saving.value = true;
  error.value = '';

  try {
    if (editingId.value) {
      await updateStudent(editingId.value, form);
    } else {
      await createStudent(form);
    }

    resetForm();
    await loadStudents();
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to save student.';
  } finally {
    saving.value = false;
  }
}

function editStudent(student: Student) {
  editingId.value = student._id;
  Object.assign(form, {
    studentNo: student.studentNo,
    name: student.name,
    gender: student.gender,
    age: student.age,
    major: student.major,
    className: student.className,
    email: student.email,
    phone: student.phone ?? '',
    status: student.status,
    enrollmentDate: student.enrollmentDate.slice(0, 10)
  });
}

async function removeStudent(student: Student) {
  const confirmed = window.confirm(`Delete ${student.name}?`);
  if (!confirmed) return;

  await deleteStudent(student._id);
  if (editingId.value === student._id) resetForm();
  await loadStudents();
}

onMounted(loadStudents);
</script>

<template>
  <main class="page">
    <section class="toolbar">
      <div>
        <p class="eyebrow">Student Management</p>
        <h1>Students</h1>
      </div>
      <div class="summary">
        <strong>{{ total }}</strong>
        <span>Total records</span>
      </div>
    </section>

    <section class="layout">
      <form class="panel form" @submit.prevent="submitForm">
        <div class="panel-title">
          <h2>{{ isEditing ? 'Edit student' : 'Add student' }}</h2>
          <button v-if="isEditing" type="button" class="ghost" @click="resetForm">Cancel</button>
        </div>

        <label>
          Student No.
          <input v-model.trim="form.studentNo" required placeholder="S2026001" />
        </label>
        <label>
          Name
          <input v-model.trim="form.name" required placeholder="Jane Chen" />
        </label>
        <label>
          Gender
          <select v-model="form.gender">
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label>
          Age
          <input v-model.number="form.age" type="number" required min="1" max="120" />
        </label>
        <label>
          Major
          <input v-model.trim="form.major" required placeholder="Computer Science" />
        </label>
        <label>
          Class
          <input v-model.trim="form.className" required placeholder="CS-1" />
        </label>
        <label>
          Email
          <input v-model.trim="form.email" type="email" required placeholder="jane@example.com" />
        </label>
        <label>
          Phone
          <input v-model.trim="form.phone" placeholder="+86 138 0000 0000" />
        </label>
        <label>
          Status
          <select v-model="form.status">
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="graduated">Graduated</option>
            <option value="suspended">Suspended</option>
          </select>
        </label>
        <label>
          Enrollment Date
          <input v-model="form.enrollmentDate" type="date" required />
        </label>

        <button class="primary" type="submit" :disabled="saving">
          {{ saving ? 'Saving...' : isEditing ? 'Update student' : 'Create student' }}
        </button>
      </form>

      <section class="panel table-panel">
        <div class="filters">
          <input v-model.trim="search" placeholder="Search students" @keyup.enter="loadStudents" />
          <select v-model="status" @change="loadStudents">
            <option value="">All status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="graduated">Graduated</option>
            <option value="suspended">Suspended</option>
          </select>
          <button type="button" class="primary" @click="loadStudents">Search</button>
        </div>

        <p v-if="error" class="error">{{ error }}</p>
        <div v-if="loading" class="empty">Loading students...</div>
        <div v-else-if="students.length === 0" class="empty">No student records yet.</div>
        <div v-else class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student No.</th>
                <th>Name</th>
                <th>Major</th>
                <th>Class</th>
                <th>Status</th>
                <th>Email</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="student in students" :key="student._id">
                <td>{{ student.studentNo }}</td>
                <td>{{ student.name }}</td>
                <td>{{ student.major }}</td>
                <td>{{ student.className }}</td>
                <td><span class="badge">{{ student.status }}</span></td>
                <td>{{ student.email }}</td>
                <td class="actions">
                  <button type="button" class="ghost" @click="editStudent(student)">Edit</button>
                  <button type="button" class="danger" @click="removeStudent(student)">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </section>
  </main>
</template>

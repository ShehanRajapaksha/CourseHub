export interface CourseApiResponse {
  course_code: string;
  course_name: string;
  department: string;
  credits: string;
  level: string;
  semester: string;
  instructor: string;
  description: string;
  duration_weeks: string;
  rating: string;
  enrolled_students: string;
  max_students: string;
}

export interface Course {
  code: string;
  name: string;
  department: string;
  credits: number;
  level: number;
  semester: number;
  instructor: string;
  description: string;
  durationWeeks: number;
  rating: number;
  enrolledStudents: number;
  maxStudents: number;
}

export interface CourseDetailApiResponse {
  course_description: string;
  instructor_name: string;
  instructor_email: string;
  course_duration_weeks: string;
  course_location: string;
  course_code: string;
  course_name: string;
  department: string;
  instructor: string;
  start_date: string;
  end_date: string;
  credits: string;
  schedule: string;
  id: string;
}

export interface CourseDetail {
  id: number;
  code: string;
  name: string;
  description: string;
  instructorName: string;
  instructorEmail: string;
  durationWeeks: number;
  location: string;
  department: string;
  startDate: string;
  endDate: string;
  credits: number;
  schedule: string;
  readingMaterials: string[];
}

import { MOCKAROO_API_KEY } from "@/src/constants/env";
import { getReadingMaterials } from "@/src/constants/readingMaterials";
import { apiClient } from "@/src/services/apiClient";
import {
    Course,
    CourseApiResponse,
    CourseDetail,
    CourseDetailApiResponse,
} from "@/src/types/course";
import { mapCourseCodeToDetailId } from "@/src/utils/courseDetail";

const parseNumber = (value: string): number => Number(value) || 0;

const mapCourse = (payload: CourseApiResponse): Course => ({
  code: payload.course_code,
  name: payload.course_name,
  department: payload.department,
  credits: parseNumber(payload.credits),
  level: parseNumber(payload.level),
  semester: parseNumber(payload.semester),
  instructor: payload.instructor,
  description: payload.description,
  durationWeeks: parseNumber(payload.duration_weeks),
  rating: parseNumber(payload.rating),
  enrolledStudents: parseNumber(payload.enrolled_students),
  maxStudents: parseNumber(payload.max_students),
});

const mapCourseDetail = (payload: CourseDetailApiResponse): CourseDetail => ({
  id: parseNumber(payload.id),
  code: payload.course_code,
  name: payload.course_name,
  description: payload.course_description,
  instructorName: payload.instructor_name,
  instructorEmail: payload.instructor_email,
  durationWeeks: parseNumber(payload.course_duration_weeks),
  location: payload.course_location,
  department: payload.department,
  startDate: payload.start_date,
  endDate: payload.end_date,
  credits: parseNumber(payload.credits),
  schedule: payload.schedule,
  readingMaterials: getReadingMaterials(payload.department),
});

export const fetchCourses = async (): Promise<Course[]> => {
  const response = await apiClient.get<CourseApiResponse[]>("/courses.json", {
    params: { key: MOCKAROO_API_KEY },
  });

  return response.data.map(mapCourse);
};

export const fetchCourseDetail = async (courseCode: string): Promise<CourseDetail> => {
  const id = mapCourseCodeToDetailId(courseCode);
  const response = await apiClient.get<CourseDetailApiResponse[]>("/courseDetails.json", {
    params: {
      key: MOCKAROO_API_KEY,
      id,
    },
  });

  if (!response.data.length) {
    throw new Error("Course detail not found");
  }

  return mapCourseDetail(response.data[0]);
};

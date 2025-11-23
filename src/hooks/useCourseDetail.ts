import { fetchCourseDetail } from "@/src/services/courseService";
import type { CourseDetail } from "@/src/types/course";
import { useEffect, useState } from "react";

interface UseCourseDetailOptions {
  courseCode?: string;
}

export const useCourseDetail = ({ courseCode }: UseCourseDetailOptions) => {
  const [data, setData] = useState<CourseDetail | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!courseCode) {
      return;
    }

    let isMounted = true;
    setIsLoading(true);
    setError(null);

    fetchCourseDetail(courseCode)
      .then((detail) => {
        if (isMounted) {
          setData(detail);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Unable to load course detail");
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [courseCode]);

  return { data, isLoading, error };
};

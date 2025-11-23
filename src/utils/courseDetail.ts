const DETAIL_VARIATION = 25;

export const mapCourseCodeToDetailId = (courseCode: string): number => {
  if (!courseCode) {
    return 1;
  }

  const hash = courseCode
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);

  return (hash % DETAIL_VARIATION) + 1;
};

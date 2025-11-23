const fallbackMaterials = [
  "Research papers from ACM Digital Library",
  "Lecture slides provided in course portal",
  "Peer-reviewed journal articles related to the topic",
];

const departmentReadingMap: Record<string, string[]> = {
  "Information Technology": [
    "Clean Code by Robert C. Martin",
    "Designing Data-Intensive Applications by Martin Kleppmann",
    "You Don't Know JS Yet series",
  ],
  "Computational Mathematics": [
    "Concrete Mathematics by Graham, Knuth, and Patashnik",
    "Introduction to Probability by Blitzstein and Hwang",
    "Numerical Recipes by Press et al.",
  ],
  Art: [
    "The Story of Art by E.H. Gombrich",
    "Art: A Visual History by DK",
    "Ways of Seeing by John Berger",
  ],
};

export const getReadingMaterials = (department: string): string[] => {
  return departmentReadingMap[department] ?? fallbackMaterials;
};

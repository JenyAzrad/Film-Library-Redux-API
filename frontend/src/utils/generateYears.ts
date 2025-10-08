export const generateYears = (startYear = 1980, endYear = 2025) => {
  return Array.from({ length: endYear - startYear + 1 }, (_, i) => endYear - i);
};


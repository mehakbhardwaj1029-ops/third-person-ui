export const getSectionProgress = (
  progress: number,
  start: number,
  end: number
) => {
  const value =
    (progress - start) / (end - start);

  return Math.min(Math.max(value, 0), 1);
};
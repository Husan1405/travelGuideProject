export const easings = {
  signature: [0.25, 1, 0.5, 1] as const,
  emphasized: [0.7, 0, 0.3, 1] as const,
  curtain: [0.86, 0, 0.07, 1] as const,
  spring: [0.34, 1.56, 0.64, 1] as const,
};

export const cssEasings = {
  signature: "cubic-bezier(0.25, 1, 0.5, 1)",
  emphasized: "cubic-bezier(0.7, 0, 0.3, 1)",
  curtain: "cubic-bezier(0.86, 0, 0.07, 1)",
};

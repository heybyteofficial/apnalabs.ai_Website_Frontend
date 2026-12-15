export const typography = {
  eyebrow: {
    fontSize: "0.72rem",
    fontWeight: "500",
    letterSpacing: "0.2em",
    lineHeight: "1.4",
  },
  masthead: {
    fontSize: "clamp(4.75rem, 16vw, 11rem)",
    fontWeight: "500",
    letterSpacing: "-0.045em",
    lineHeight: "0.84",
  },
  hero: {
    fontSize: "clamp(3.1rem, 7vw, 6.25rem)",
    lineHeight: "0.96",
  },
};

export const cssTypeVariables = {
  "--type-eyebrow-size": typography.eyebrow.fontSize,
  "--type-eyebrow-weight": typography.eyebrow.fontWeight,
  "--type-eyebrow-tracking": typography.eyebrow.letterSpacing,
  "--type-eyebrow-leading": typography.eyebrow.lineHeight,
  "--type-masthead-size": typography.masthead.fontSize,
  "--type-masthead-weight": typography.masthead.fontWeight,
  "--type-masthead-tracking": typography.masthead.letterSpacing,
  "--type-masthead-leading": typography.masthead.lineHeight,
};

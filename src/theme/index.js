import { cssColorVariables } from "./colors";
import { cssSpaceVariables } from "./spacing";
import { cssTypeVariables } from "./typography";

export { colors } from "./colors";
export { spacing } from "./spacing";
export { typography } from "./typography";

export const cssVariables = {
  ...cssColorVariables,
  ...cssTypeVariables,
  ...cssSpaceVariables,
};

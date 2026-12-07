export type ActionResult = {
  success: boolean;
  message: string;
  fieldErrors?: Record<string, string>;
};

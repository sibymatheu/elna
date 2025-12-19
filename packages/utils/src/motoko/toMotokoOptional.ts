export const convertToMotokoOptional = <T>(value: T | undefined): [T] | [] => {
  return value !== undefined ? ([value] as [T]) : [];
};

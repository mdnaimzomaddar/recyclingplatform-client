export const homeFor = (role) =>
  role === "admin" ? "/admin/dashboard" : role === "operator" ? "/operator/dashboard" : "/dashboard";

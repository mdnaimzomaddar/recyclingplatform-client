import { api } from "@/lib/api";

export const resource = (name) => ({
  load: () => api(`/api/admin/${name}`),
  save: (body, id) => api(`/api/admin/${name}${id ? `/${id}` : ""}`, { method: id ? "PUT" : "POST", body: JSON.stringify(body) }),
  remove: (id) => api(`/api/admin/${name}/${id}`, { method: "DELETE" }),
});
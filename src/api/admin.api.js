import api from "./axios";

export const getUsers     = (page = 1, search = "") =>
    api.get(`/admin/users?page=${page}&search=${search}`);

export const deleteUser   = (id)  => api.delete(`/admin/users/${id}`);
export const getStats     = ()    => api.get("/admin/stats");
export const upgradeUser  = (id)  => api.post(`/admin/users/${id}/upgrade`);
export const extendUser   = (id)  => api.post(`/admin/users/${id}/extend`);
export const downgradeUser= (id)  => api.post(`/admin/users/${id}/downgrade`);
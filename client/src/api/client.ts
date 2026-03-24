import axios from "axios";
import type { User } from "@/shared/types/user";

export const api = axios.create({ baseURL: ''})

const get = <T>(url: string): Promise<T> => api.get(url).then(r => r.data)
const post = <T>(url: string, data: any): Promise<T> => api.post(url, data).then(r => r.data)
const patch = <T>(url: string, data: any): Promise<T> => api.patch(url, data).then(r => r.data)
const del = <T>(url: string): Promise<T> => api.delete(url).then(r => r.data)

export const usersApi = {
  list: () => get<User[]>('/api/users'),
  getById: (id: number) => get<User[]>(`/api/users/${id}`),
}
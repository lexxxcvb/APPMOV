import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Tipos para las entidades
export interface Paciente {
  IdPaciente?: number
  Nombre: string
  Apellido: string
  FechaNacimiento: string
  Genero: string
  Telefono: string
  Email: string
  Direccion?: string
}

export interface Medico {
  IdMedico?: number
  Nombre: string
  Apellido: string
  Especialidad: string
  Telefono: string
  Email: string
}

export interface Cita {
  IdCita?: number
  IdPaciente: number
  IdMedico: number
  FechaHora: string
  Motivo: string
  Estado?: string
}

// Servicios de Pacientes
export const pacientesService = {
  getAll: () => api.get<Paciente[]>('/pacientes'),
  getById: (id: number) => api.get<Paciente>(`/pacientes/${id}`),
  create: (data: Omit<Paciente, 'IdPaciente'>) => api.post('/pacientes', data),
  update: (id: number, data: Partial<Paciente>) => api.put(`/pacientes/${id}`, data),
  delete: (id: number) => api.delete(`/pacientes/${id}`)
}

// Servicios de Médicos
export const medicosService = {
  getAll: () => api.get<Medico[]>('/medicos'),
  getById: (id: number) => api.get<Medico>(`/medicos/${id}`),
  create: (data: Omit<Medico, 'IdMedico'>) => api.post('/medicos', data),
  update: (id: number, data: Partial<Medico>) => api.put(`/medicos/${id}`, data),
  delete: (id: number) => api.delete(`/medicos/${id}`)
}

// Servicios de Citas
export const citasService = {
  getAll: () => api.get<Cita[]>('/citas'),
  getById: (id: number) => api.get<Cita>(`/citas/${id}`),
  create: (data: Omit<Cita, 'IdCita'>) => api.post('/citas', data),
  update: (id: number, data: Partial<Cita>) => api.put(`/citas/${id}`, data),
  delete: (id: number) => api.delete(`/citas/${id}`)
}

export default api


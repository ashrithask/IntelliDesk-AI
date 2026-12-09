import axios from 'axios'
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:8080/api'})
export const getTickets=()=>api.get('/tickets').then(r=>r.data)
export const getStats=()=>api.get('/tickets/stats').then(r=>r.data)
export const createTicket=data=>api.post('/tickets',data).then(r=>r.data)
export const updateTicket=(id,data)=>api.put(`/tickets/${id}`,data).then(r=>r.data)
export const deleteTicket=id=>api.delete(`/tickets/${id}`)
export const analyzeIssue=data=>api.post('/ai/analyze',data).then(r=>r.data)
export const askAssistant=question=>api.post('/ai/chat',{question}).then(r=>r.data)

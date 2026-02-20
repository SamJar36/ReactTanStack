import { useQuery } from '@tanstack/react-query'
import { getTasks } from '../services/tasks.service.ts'

export function useGetAllTasks() {
    return useQuery({
        queryKey: ['tasks'],
        queryFn: () => getTasks()
    })
}
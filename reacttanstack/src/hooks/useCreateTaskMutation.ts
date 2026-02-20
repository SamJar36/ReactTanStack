import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createTask } from '../services/tasks.service.ts'
import type { CreateTaskInput } from '../services/tasks.service.ts'

export function useCreateNewTask() {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateTaskInput) => createTask(payload),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['tasks']});
        },
    })
}
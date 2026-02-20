import { useGetAllTasks } from '../hooks/useTasksQuery.ts'
import { useCreateNewTask } from '../hooks/useCreateTaskMutation.ts'
import { useState, useMemo, useEffect } from 'react'
import type { Task, CreateTaskInput } from '../services/tasks.service.ts'

export function TaskPage() {
    const { data, isLoading, isError, error } = useGetAllTasks();

    const [title, setTitle] = useState<string>("");
    const [body, setBody] = useState<string>("");
    const [isMutating, setMutationBool] = useState<boolean>(false);
    const mutation = useCreateNewTask();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMutationBool(true);

        const newTask: CreateTaskInput = {
            title: title,
            body: body
        }

        mutation.mutate(
            newTask,
            {
                onSuccess: () => {
                    setTitle("");
                    setBody("");
                    setMutationBool(false);
                },
            }
        );
    }

    const isButtonEnabled = useMemo(() => {
        return !isMutating
    }, [isMutating])

    if (isLoading) return <p>Loading tasks...</p>;
    if (isError) return <p>Error: {String(error)}</p>;

    return (
        <div>
            <h3>Create Task</h3>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title:</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>
                <div>
                    <label>Body:</label>
                    <input
                        type="text"
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                    />
                </div>
                <button type="submit" disabled={mutation.isPending}>
                    {mutation.isPending ? "Creating..." : "Create"}
                </button>
                {mutation.isError && (
                    <p style={{ color: "red" }}>
                        Error creating task
                    </p>
                )}
            </form>

            <h3>Tasks</h3>
            <ul>
                {data?.map(task => (
                  <li key={task.id}>
                    <strong>{task.title}</strong>
                  </li>
                ))}
            </ul>
        </div>
    )
}
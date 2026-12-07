import type { TaskFormType, TaskType } from "@/types/index";
import { priorityList, statusList } from "@/utils/index";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom"
import ErrorMessage from "../ErrorMessage";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTask } from "@/services/TaskService";

type ModalEditTaskProps = {
    task: TaskType
}

export default function ModalEditTask({ task }: ModalEditTaskProps) {

    const navigate = useNavigate();

    const param = useParams();
    const projectId = param.projectId!

    const { register, handleSubmit, reset, formState: { errors } } = useForm<TaskFormType>({
        defaultValues: {
            name: task.name,
            description: task.description,
            priority: task.priority,
            status: task.status
        }
    })

    const queryClient = useQueryClient();
    const {mutate} = useMutation({
        mutationFn: updateTask,
        onSuccess: data => {
            queryClient.invalidateQueries({queryKey: ['projectDetail', projectId]})
            navigate(location.pathname, {replace: true});
            reset();
            queryClient.invalidateQueries({queryKey: ['taskEdit', task._id]})
            console.log(data);
        },
        onError: error => {
            console.log(error);
        }
    })

    const handleUpdateTask = (formData: TaskFormType) => mutate({projectId, taskId: task._id, formData})

    return (
        <div
            id="modalTarea"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="tituloModal"
                className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-200"
            >
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 id="tituloModal" className="text-lg font-semibold text-slate-900">
                            Editar tarea
                        </h2>
                        <p id="subtituloModal" className="mt-1 text-sm text-slate-500">
                            Los cambios se verán reflejados en la lista de tareas.
                        </p>
                    </div>
                    <button
                        onClick={() => navigate(location.pathname, { replace: true })}
                        type="button"
                        data-close-modal=""
                        aria-label="Cerrar"
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="h-4 w-4"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                </div>
                <form onSubmit={handleSubmit(handleUpdateTask)} id="formTarea" className="mt-6 space-y-4">
                    <div>
                        <label
                            htmlFor="nombreTarea"
                            className="block text-sm font-medium text-slate-700"
                        >
                            Nombre
                        </label>
                        <input
                            id="nombreTarea"
                            type="text"
                            placeholder="Ej. Revisar textos de la página de inicio"
                            className="mt-1.5 w-full rounded-xl border-0 bg-slate-100 px-3 py-2.5 text-sm text-slate-800 ring-1 ring-inset ring-slate-200 transition placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            {...register('name', {
                                required: 'Agrega un nombre a la tarea'
                            })}
                        />
                        {errors.name && (
                            <ErrorMessage>{errors.name.message}</ErrorMessage>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="descripcionTarea"
                            className="block text-sm font-medium text-slate-700"
                        >
                            Descripción
                        </label>
                        <textarea
                            id="descripcionTarea"
                            rows={3}
                            maxLength={240}
                            placeholder="¿Qué hay que hacer?"
                            className="mt-1.5 w-full resize-none rounded-xl border-0 bg-slate-100 px-3 py-2.5 text-sm text-slate-800 ring-1 ring-inset ring-slate-200 transition placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            {...register('description', {
                                required: 'Agrega una descripción a la tarea'
                            })}
                        />
                        {errors.description && (
                            <ErrorMessage>{errors.description.message}</ErrorMessage>
                        )}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="prioridadTarea"
                                className="block text-sm font-medium text-slate-700"
                            >
                                Prioridad
                            </label>
                            <div className="relative mt-1.5">
                                <select
                                    id="prioridadTarea"
                                    className="w-full appearance-none rounded-xl border-0 bg-slate-100 py-2.5 pl-3 pr-9 text-sm text-slate-800 ring-1 ring-inset ring-slate-200 transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    {...register('priority', {
                                        required: 'Agrega una prioridad a la tarea'
                                    })}
                                >
                                    <option value="">--Elige una prioridad--</option>
                                    {priorityList.map(priority => (
                                        <option key={priority.value} value={priority.value}>{priority.name}</option>
                                    ))}

                                </select>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                                    />
                                </svg>
                                {errors.priority && (
                                    <ErrorMessage>{errors.priority.message}</ErrorMessage>
                                )}
                            </div>
                        </div>
                        <div>
                            <label
                                htmlFor="estadoTarea"
                                className="block text-sm font-medium text-slate-700"
                            >
                                Estado
                            </label>
                            <div className="relative mt-1.5">
                                <select
                                    id="estadoTarea"
                                    className="w-full appearance-none rounded-xl border-0 bg-slate-100 py-2.5 pl-3 pr-9 text-sm text-slate-800 ring-1 ring-inset ring-slate-200 transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    {...register('status', {
                                        required: 'Agrega un estado a la tarea'
                                    })}
                                >
                                    <option value="">--Elige un estado--</option>
                                    {statusList.map(status => (
                                        <option key={status.value} value={status.value}>{status.name}</option>
                                    ))}

                                </select>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                                    />
                                </svg>
                                {errors.status && (
                                    <ErrorMessage>{errors.status.message}</ErrorMessage>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                        <button
                            onClick={() => navigate(location.pathname, { replace: true })}
                            type="button"
                            data-close-modal=""
                            className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-slate-200 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            id="btnGuardar"
                            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                        >
                            Guardar cambios
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

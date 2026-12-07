import type { ProjectFormType } from "@/types/index";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import ErrorMessage from "../ErrorMessage";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProject } from "@/services/ProjectService";

export default function ModalNewProject() {

    const location = useLocation();
    const navigate = useNavigate();

    const queryParams = new URLSearchParams(location.search);
    const newProject = queryParams.get('newProject')
    const modalState = newProject ? true : false

    const { register, handleSubmit, reset, formState: { errors } } = useForm<ProjectFormType>({
        defaultValues: {
            name: '',
            description: '',
            client: '',
            date_end: ''
        }
    })

    const queryClient = useQueryClient();
    const { mutate } = useMutation({
        mutationFn: createProject,
        onSuccess: data => {
            queryClient.invalidateQueries({ queryKey: ['projects'] })
            navigate(location.pathname, { replace: true });
            reset();
        },
        onError: error => {

        }
    })

    const handleCreateProject = (formData: ProjectFormType) => mutate(formData)

    return (
        <div
            id="modalProyecto"
            className={`${modalState ? 'flex' : 'hidden'} fixed inset-0 z-50 items-center justify-center overflow-y-auto bg-slate-900/40 p-4 backdrop-blur-sm`}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="tituloModal"
                className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-200"
            >
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 id="tituloModal" className="text-lg font-semibold text-slate-900">
                            Nuevo proyecto
                        </h2>
                        <p id="subtituloModal" className="mt-1 text-sm text-slate-500">
                            Completa los datos para crear el proyecto.
                        </p>
                    </div>
                    <button
                        onClick={() => navigate(location.pathname, { replace: true })}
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
                <form onSubmit={handleSubmit(handleCreateProject)} id="formProyecto" className="mt-6 space-y-4">
                    <div>
                        <label
                            htmlFor="nombreProyecto"
                            className="block text-sm font-medium text-slate-700"
                        >
                            Nombre
                        </label>
                        <input
                            id="nombreProyecto"
                            type="text"
                            maxLength={80}
                            placeholder="Ej. Portal de clientes"
                            className="mt-1.5 w-full rounded-xl border-0 bg-slate-100 px-3 py-2.5 text-sm text-slate-800 ring-1 ring-inset ring-slate-200 transition placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            {...register('name', {
                                required: 'Agrega nombre del proyecto'
                            })}
                        />
                        {errors.name && (
                            <ErrorMessage>{errors.name.message}</ErrorMessage>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="descripcionProyecto"
                            className="block text-sm font-medium text-slate-700"
                        >
                            Descripción
                        </label>
                        <textarea
                            id="descripcionProyecto"
                            rows={3}
                            maxLength={240}
                            placeholder="¿De qué trata el proyecto?"
                            className="mt-1.5 w-full resize-none rounded-xl border-0 bg-slate-100 px-3 py-2.5 text-sm text-slate-800 ring-1 ring-inset ring-slate-200 transition placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            defaultValue={""}
                            {...register('description', {
                                required: 'Agrega una descripción del proyecto'
                            })}
                        />
                        {errors.description && (
                            <ErrorMessage>{errors.description.message}</ErrorMessage>
                        )}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="clienteProyecto"
                                className="block text-sm font-medium text-slate-700"
                            >
                                Nombre del cliente
                            </label>
                            <input
                                id="clienteProyecto"
                                type="text"
                                maxLength={60}
                                placeholder="Ej. Grupo Andina"
                                className="mt-1.5 w-full rounded-xl border-0 bg-slate-100 px-3 py-2.5 text-sm text-slate-800 ring-1 ring-inset ring-slate-200 transition placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                {...register('client', {
                                    required: 'Agrega nombre del cliente'
                                })}
                            />
                            {errors.client && (
                                <ErrorMessage>{errors.client.message}</ErrorMessage>
                            )}
                        </div>
                        <div>
                            <label
                                htmlFor="fechaProyecto"
                                className="block text-sm font-medium text-slate-700"
                            >
                                Fecha estimada de fin
                            </label>
                            <input
                                id="fechaProyecto"
                                type="date"
                                className="mt-1.5 w-full rounded-xl border-0 bg-slate-100 px-3 py-2.5 text-sm text-slate-800 ring-1 ring-inset ring-slate-200 transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                {...register('date_end', {
                                    required: 'Agrega una fecha estimada de finalización del proyecto'
                                })}
                            />
                            {errors.date_end && (
                                <ErrorMessage>{errors.date_end.message}</ErrorMessage>
                            )}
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
                            id="btnGuardar"
                            type="submit"
                            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                        >
                            Crear proyecto
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

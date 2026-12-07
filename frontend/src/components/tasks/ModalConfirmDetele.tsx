import { deleteTask, getTaskById } from "@/services/TaskService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate, useParams } from "react-router-dom"

export default function ModalConfirmDelete() {

    const location = useLocation();
    const param = useParams();
    const navigate = useNavigate()

    const taskDelete = new URLSearchParams(location.search).get('taskDelete');
    const modalState = taskDelete ? true : false
    const projectId = param.projectId!
    const taskId = taskDelete!

    const { data } = useQuery({
        queryKey: ['taskDelete', projectId],
        queryFn: () => getTaskById({projectId, taskId}),
        enabled: !!taskId,
        retry: false
    })

    const queryClient = useQueryClient()
    
    const {mutate} = useMutation({
        mutationFn: deleteTask,
        onSuccess: data => {
            navigate(location.pathname, {replace: true});
            queryClient.invalidateQueries({queryKey: ['projectDetail', projectId]})
            console.log(data);
        },
        onError: error => {
            console.log(error);
        }
    })

    if (data) return (
        <div
            id="modalEliminar"
            className={`fixed inset-0 z-55 ${modalState ? 'flex' : 'hidden'} items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm`}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="tituloEliminar"
                aria-describedby="textoEliminar"
                className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-200"
            >
                <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rose-50 text-rose-600 ring-8 ring-rose-50/60">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.8"
                            stroke="currentColor"
                            className="h-5 w-5"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                            />
                        </svg>
                    </span>
                    <div className="min-w-0">
                        <h2
                            id="tituloEliminar"
                            className="text-lg font-semibold text-slate-900"
                        >
                            ¿Estás seguro de eliminar esta tarea?
                        </h2>
                        <p
                            id="textoEliminar"
                            className="mt-1.5 text-sm leading-relaxed text-slate-500"
                        >
                            Se quitará{" "}
                            <span id="nombreEliminar" className="font-semibold text-slate-800">{`«${data.name}» `}</span>
                            del listado. Esta acción no se puede deshacer.
                        </p>
                    </div>
                </div>
                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <button
                        onClick={() => navigate(location.pathname, { replace: true })}
                        type="button"
                        data-cerrar-eliminar=""
                        className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-slate-200 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={() => mutate({projectId, taskId})}
                        type="button"
                        id="btnConfirmarEliminar"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700 active:scale-[.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.8"
                            stroke="currentColor"
                            className="h-4 w-4"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                            />
                        </svg>
                        Eliminar
                    </button>
                </div>
            </div>
        </div>

    )
}

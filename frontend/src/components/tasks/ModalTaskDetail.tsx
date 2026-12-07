import { getTaskById, updateStatus } from "@/services/TaskService";
import { prioritySpanish } from "@/translate/index";
import type { StatusType } from "@/types/index";
import { priorityStyles, statusList } from "@/utils/index";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate, useParams } from "react-router-dom"

export default function ModalTaskDetail() {

    const param = useParams();
    const navigate = useNavigate();

    const location = useLocation();
    const queryParam = new URLSearchParams(location.search).get('taskView');
    const taskView = queryParam ? true : false;

    const projectId = param.projectId!
    const taskId = queryParam!;

    const { data } = useQuery({
        queryKey: ['task', taskId],
        queryFn: () => getTaskById({ taskId, projectId }),
        enabled: !!taskId
    })

    const queryClient = useQueryClient();
    const {mutate} = useMutation({
        mutationFn: updateStatus,
        onSuccess: data => {
            navigate(location.pathname, {replace: true});
            queryClient.invalidateQueries({queryKey: ['projectDetail', projectId]})
            console.log(data);
        },
        onError: error => {
            console.log(error);
        }
    })
    
    const onChangeStatus = (e: React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>) => {
        const status = e.target.value as StatusType
        const data = {projectId, taskId, status}
        mutate(data)
    }

    if (data) return (
        <div
            id="modalDetalle"
            className={`fixed inset-0 z-50 ${taskView ? 'flex' : 'hidden'} items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm`}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="tituloDetalle"
                className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-200"
            >
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 id="tituloDetalle" className="text-lg font-semibold text-slate-900">
                            Detalle de la tarea
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Información y estado actual de la tarea.
                        </p>
                    </div>
                    <button
                        onClick={() => navigate(location.pathname, { replace: true })}
                        type="button"
                        data-cerrar-detalle=""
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
                <div className="mt-6 space-y-5">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Nombre
                        </p>
                        <p
                            id="detalleNombre"
                            className="mt-1 text-base font-semibold text-slate-900"
                        >
                            {data.name}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Descripción
                        </p>
                        <p
                            id="detalleDescripcion"
                            className="mt-1 text-sm leading-relaxed text-slate-600"
                        >
                            {data.description}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Prioridad
                        </p>
                        <span
                            id="detallePrioridad"
                            className={priorityStyles[data.priority][0]}
                        >
                            <span className={priorityStyles[data.priority][1]}/>
                            {prioritySpanish[data.priority]}
                        </span>
                    </div>
                    <div>
                        <label
                            htmlFor="detalleEstado"
                            className="block text-sm font-medium text-slate-700"
                        >
                            Estado
                        </label>
                        <div className="relative mt-1.5">
                            <select
                                id="detalleEstado"
                                name="status"
                                // onChange={() => onChangeStatus()}
                                onChange={onChangeStatus}
                                className="w-full appearance-none rounded-xl border-0 bg-slate-100 py-2.5 pl-3 pr-9 text-sm text-slate-800 ring-1 ring-inset ring-slate-200 transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                defaultValue={data.status}
                            >
                                {statusList.map(status => (
                                    <option value={status.value} key={status.value}>{status.name}</option>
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
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

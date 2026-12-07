import { calculatePorcent, transformDate } from "@/helpers/index";
import { getProjectById } from "@/services/ProjectService";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation, useNavigate } from "react-router-dom"

export default function ModalProjectDetails() {
    const navigate = useNavigate();
    const location = useLocation();

    const projectId = new URLSearchParams(location.search).get('projectView')!;
    const projectView = projectId ? true : false

    const {data} = useQuery({
        queryKey: ['project', projectId],
        queryFn: () => getProjectById(projectId),
        enabled: !!projectId,
        retry: false
    })
    
    if (data) return (
        <div
            id="modalDetalle"
            className={`fixed inset-0 z-50 ${projectView ? 'flex' : 'hidden'} items-center justify-center overflow-y-auto bg-slate-900/40 p-4 backdrop-blur-sm`}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="tituloDetalle"
                className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-xl ring-1 ring-slate-200"
            >
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
                    <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                            Detalle del proyecto
                        </p>
                        <h2
                            id="tituloDetalle"
                            className="mt-1 truncate text-lg font-semibold text-slate-900"
                        >
                            {data.name}
                        </h2>
                    </div>
                    <button
                        onClick={() => navigate(location.pathname, { replace: true })}
                        type="button"
                        data-close-detalle=""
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
                <div className="px-6 py-5">
                    {/* Datos del proyecto */}
                    <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
                        <div className="col-span-2">
                            <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                                Cliente
                            </dt>
                            <dd
                                id="detalleCliente"
                                className="mt-0.5 truncate text-sm font-medium text-slate-700"
                            >
                                {data.client}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                                Finaliza
                            </dt>
                            <dd id="detalleEntrega" className="mt-0.5 text-sm text-slate-700">
                                {transformDate(data.date_end)}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                                Creado
                            </dt>
                            <dd id="detalleCreado" className="mt-0.5 text-sm text-slate-700">
                                {transformDate(data.createdAt)}
                            </dd>
                        </div>
                    </dl>
                    {/* Avance del proyecto */}
                    <div className="mt-5 flex items-baseline justify-between gap-2">
                        <span
                            id="nivelDetalle"
                            className="text-xs font-semibold uppercase tracking-wide text-indigo-600 "
                        >
                            Avanzando · {calculatePorcent(data.tasks)}%
                        </span>
                        <span
                            id="tareasDetalle"
                            className="shrink-0 text-xs font-medium text-slate-500"
                        >
                            {data.tasks.length} tareas
                        </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                            id="barraDetalle"
                            className="h-full rounded-full bg-indigo-600"
                            style={{ width: `${calculatePorcent(data.tasks)}%` }}
                        />
                    </div>
                </div>
                <div className="flex flex-col-reverse gap-2 border-t border-slate-100 px-6 py-4 sm:flex-row sm:justify-end">
                    <button
                        onClick={() => navigate(location.pathname, { replace: true })}
                        type="button"
                        data-close-detalle=""
                        className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-slate-200 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                        Cerrar
                    </button>
                    <Link
                        to={`proyecto/${data._id}/tareas`}
                        className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                    >
                        Ver todas las tareas
                    </Link>
                </div>
            </div>
        </div>
    )
}

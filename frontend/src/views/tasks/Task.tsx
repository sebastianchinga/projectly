import ModalConfirmDelete from "@/components/tasks/ModalConfirmDetele";
import ModalNewTask from "@/components/tasks/ModalNewTask";
import ModalTaskDetail from "@/components/tasks/ModalTaskDetail";
import TaskDetails from "@/components/tasks/TaskDetails";
import TaskEditData from "@/components/tasks/TaskEditData";
import { countTasksByStatus, tasksByPriority, tasksByStatus } from "@/helpers/index";
import { getProjectById } from "@/services/ProjectService";
import { priorityList, statusList } from "@/utils/index";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function Task() {

  const [search, setSearch] = useState<{[key: string]: string}>({
    status: '',
    priority: ''
  });

  const param = useParams();
  const projectId = param.projectId!

  const { data } = useQuery({
    queryKey: ['projectDetail', projectId],
    queryFn: () => getProjectById(projectId)
  })

  const onChangeFilter = (e: React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>) => {
    setSearch((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const resultFilters = data ? data.tasks.filter((task) => tasksByStatus(task, search)).filter((task) => tasksByPriority(task, search)) : []

  if (data) return (
    <>
      {/* Botón de regreso */}
      <Link
        to={'/'}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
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
            d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
          />
        </svg>
        Proyectos
      </Link>

      {/* Proyecto que pertenece las tareas */}
      <div className="mb-6 mt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
          Proyecto
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          {data.name}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          <span id="totalTareas">{data.tasks.length}</span> tareas ·{" "}
          <span id="tareasCompletadas">{countTasksByStatus('completed', data.tasks)}</span> completadas
        </p>
      </div>

      {/* Filtros + accion */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          {/* Filtro por estado */}
          <div className="relative">
            <select
              id="filtroEstado"
              aria-label="Filtrar tareas por estado"
              onChange={onChangeFilter}
              name="status"
              className="w-full appearance-none rounded-xl border-0 bg-white py-2.5 pl-3.5 pr-9 text-sm font-medium text-slate-700 ring-1 ring-inset ring-slate-200 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:w-48"
            >

              <option value="">Todos los estados</option>
              {statusList.map(state => (
                <option key={state.value} value={state.value}>{state.name}</option>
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
          {/* Filtro por prioridad */}
          <div className="relative">
            <select
              id="filtroPrioridad"
              onChange={onChangeFilter}
              name="priority"
              aria-label="Filtrar tareas por prioridad"
              className="w-full appearance-none rounded-xl border-0 bg-white py-2.5 pl-3.5 pr-9 text-sm font-medium text-slate-700 ring-1 ring-inset ring-slate-200 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:w-48"
            >
              <option value="">Todas las prioridades</option>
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
          </div>
        </div>
        <Link
          to={'?newTask=true'}
          data-open-modal=""
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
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
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>
          Agregar tarea
        </Link>
      </div>

      {/* Listado de tareas */}
      <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
        <ul id="listaTareas" className="divide-y divide-slate-100">
          {/* ---------- Tarea 1 ---------- */}
          {resultFilters.length > 0 ? (
            resultFilters.map(task => (
              <TaskDetails task={task} key={task._id}/>
            ))
          ) : (
            <div id="sinTareas" className="px-6 py-16 text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="mx-auto h-10 w-10 text-slate-300"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p id="tituloVacio" className="mt-4 text-sm font-semibold text-slate-700">
                Este proyecto no tiene tareas
              </p>
              <p id="textoVacio" className="mt-1 text-sm text-slate-500">
                Agrega la primera tarea para empezar a organizar el trabajo.
              </p>
            </div>
          )}
        </ul >
      </section >

      <ModalNewTask />
      <ModalTaskDetail />
      <TaskEditData />
      <ModalConfirmDelete />
    </>
  )
}

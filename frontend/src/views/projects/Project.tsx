import ModalConfirmDelete from "@/components/projects/ModalConfirmDelete";
import ModalNewProject from "@/components/projects/ModalNewProject";
import ModalProjectDetails from "@/components/projects/ModalProjectDetails";
import ProjectDetails from "@/components/projects/ProjectDetails";
import ProjectEditData from "@/components/projects/ProjectEditData";
import { getProjects } from "@/services/ProjectService";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

export default function Project() {

  const { data } = useQuery({
    queryKey: ['projects'],
    queryFn: getProjects
  })


  if (data) return (
    <>
      {/* Encabezado */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Proyectos
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            <span id="contadorProyectos">6</span> proyectos · selecciona uno para ver
            sus tareas
          </p>
        </div>
        {/* Acción principal */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            to={`?newProject=true`}
            type="button"
            data-open-modal=""
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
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
            Nuevo proyecto
          </Link>
        </div>
      </div>

      {/* Lista de proyectos */}
      <section
        id="gridProyectos"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {data.map(project => (
          <ProjectDetails key={project._id} project={project} />
        ))}
      </section>

      {/* Modales */}
      <ModalNewProject />
      <ModalProjectDetails />
      <ModalConfirmDelete />
      <ProjectEditData />
      
    </>
  )
}

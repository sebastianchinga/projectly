import { getTaskById } from "@/services/TaskService";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useParams } from "react-router-dom"
import ModalEditTask from "./ModalEditTask";

export default function TaskEditData() {

  const location = useLocation();
  const param = useParams();

  const taskEdit = new URLSearchParams(location.search).get('taskEdit');

  const taskId = taskEdit!
  const projectId = param.projectId!

  const { data, isLoading } = useQuery({
    queryKey: ['taskEdit', taskId],
    queryFn: () => getTaskById({ projectId, taskId }),
    enabled: !!taskId
  })

  if (isLoading) return 'Cargando...'

  if (data) return <ModalEditTask task={data} />
}

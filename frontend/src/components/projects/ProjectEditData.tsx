import { useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProjectById } from "@/services/ProjectService";
import ModalEditProject from "./ModalEditProject";

export default function ProjectEditData() {
    const location = useLocation();

    const projectEdit = new URLSearchParams(location.search).get('projectEdit');
    const projectId = projectEdit!!

    const { data } = useQuery({
        queryKey: ['projectEdit', projectEdit],
        queryFn: () => getProjectById(projectId),
        enabled: !!projectId,
        retry: false
    })

    if (data) return <ModalEditProject project={data} />
}

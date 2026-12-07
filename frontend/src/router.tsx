import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Project from "./views/projects/Project";
import Task from "./views/tasks/Task";

export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route index={true} element={<Project />} />
                    <Route path="/proyecto/:projectId/tareas" element={<Task />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

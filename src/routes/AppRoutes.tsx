import { Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
const TaskDetails = lazy(() => import("../components/task/TaskDetails"))
const TaskList = lazy(() => import("../components/task/TaskList"))
function AppRoutes() {
    return (
    <Suspense>
    <Routes>
        <Route path="/" element={<TaskList/>}/>
        <Route path="/tasks/:id" element={<TaskDetails/>}/>
    </Routes>
    </Suspense>
    )
}

export default AppRoutes;
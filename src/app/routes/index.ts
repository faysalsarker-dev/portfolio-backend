import { Router } from "express"

import UserRoute from "../modules/auth/auth.route"
import AppConfig from "../modules/appSetting/appConfig.routes"
import BlogRoute from "../modules/blog/blog.route"
import ProjectRoute from "../modules/project/project.route"
export const router = Router()

interface ModuleRoute {
    path: string;
    route: Router;
}

const moduleRoutes: ModuleRoute[] = [
    {
        path: "/user",
        route: UserRoute
    },
   {
       path: "/blog",
       route: BlogRoute
   },
   {
       path: "/project",
       route: ProjectRoute
   },
   {
       path: "/app-config",
       route: AppConfig
   },
]

moduleRoutes.forEach((route) => {
    router.use(route.path, route.route)
})


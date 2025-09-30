"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const auth_route_1 = __importDefault(require("../modules/auth/auth.route"));
const appConfig_routes_1 = __importDefault(require("../modules/appSetting/appConfig.routes"));
const blog_route_1 = __importDefault(require("../modules/blog/blog.route"));
const project_route_1 = __importDefault(require("../modules/project/project.route"));
exports.router = (0, express_1.Router)();
const moduleRoutes = [
    {
        path: "/user",
        route: auth_route_1.default
    },
    {
        path: "/blog",
        route: blog_route_1.default
    },
    {
        path: "/project",
        route: project_route_1.default
    },
    {
        path: "/app-config",
        route: appConfig_routes_1.default
    },
];
moduleRoutes.forEach((route) => {
    exports.router.use(route.path, route.route);
});

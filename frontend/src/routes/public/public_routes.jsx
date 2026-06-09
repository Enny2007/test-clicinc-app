import e from "express";
import Login  from "../../pages/Login";
import StudentDashboard from "../../pages/StudentDashboard";
import { ALL_ROUTES } from "../AllRoutes";
const {PUBLIC} = ALL_ROUTES;


export const ALL_PUBLIC_ROUTES =[
    {
        element:layoutIndex,
        path:PUBLIC?.LOGIN,
            children:[
      {element:Login,path:PUBLIC?.LOGIN},
      {element:StudentDashboard,path:PUBLIC?.STUDENT_DASHBOARD}, 
            ],
    },
];
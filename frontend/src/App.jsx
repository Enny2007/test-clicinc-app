import {Route,Routes} from "react-router-dom"
import {ALL_PUBLIC_ROUTES} from "./routes/AllRoutes"

function App() {
  return (
    <Routes>
      {ALL_PUBLIC_ROUTES.map((route, idx) => (
        <Route key={idx} path={route.path} element={<route.element />}>
          {route.children &&    
            route.children.map((child, childIdx) => (
              <Route
                key={childIdx}
                path={child.path}
                element={<child.element />}
              />
            ))}
        </Route>
      ))}
    </Routes>
  );
}
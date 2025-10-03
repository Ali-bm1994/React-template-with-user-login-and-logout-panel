import Home from "./pages/home/Home";
import About from "./pages/About/About";
import Articel from "./pages/Articel/Articel";
import Course from "./pages/course/Course";
import Login from "./pages/login/Login";
import Panel from "./pages/panel/Panel";
import Setting from "./pages/Setting";
import PriveteRoute from "./components/navbar/PriveteRoute";


const routes = [
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
  {
    path: "articel/*",
    element: <Articel />,
    children: [
      { path: "php", element: <h2>php Articel</h2> },
      { path: "js", element: <h2>javascrept Articel</h2> },
      { path: "react", element: <h2>react Articel</h2> },
    ],
  },
  { path: "/login", element: <Login /> },
  { path: "/panel", element: <PriveteRoute><Panel /></PriveteRoute> },
  { path: "/setting", element: <PriveteRoute><Setting /></PriveteRoute> },


  { path: "/course/:courseId", element: <Course /> },
];
export default routes;

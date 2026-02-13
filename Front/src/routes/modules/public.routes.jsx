import PublicLayout from '../../layouts/PublicLayout'; // Importamos el Layout
import Home from '../../pages/Home';
import Rooms from '../../pages/Rooms';
import Services from '../../pages/Services';
import Contact from '../../pages/Contact';

export const publicRoutes = [
  {
    element: <PublicLayout />, // Envolvemos todo en el diseño público
    children: [
      { path: "/", element: <Home /> },
      { path: "/home", element: <Home /> },
      { path: "/rooms", element: <Rooms /> },
      { path: "/services", element: <Services /> },
      { path: "/contact", element: <Contact /> },
    ]
  }
];
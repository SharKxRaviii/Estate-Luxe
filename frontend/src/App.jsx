import { createBrowserRouter, RouterProvider } from "react-router-dom";
import About from "./components/About"
import Agents from './components/Agents';
import Contact from "./components/Contact";
import HomePage from "./components/Home";
import Listings from "./components/Listings";
import PropertyDetails from "./components/PropertyDetails";
import Layout from "./components/Layout";
import { Toaster } from "@/components/ui/sonner";

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children: [
      {
        index: true,
        element: <HomePage/>
      },
      {
        path: 'about',
        element: <About/>
      },
      {
        path: 'contact',
        element: <Contact/>
      },
      {
        path: 'agents',
        element: <Agents/>
      },
      {
        path: 'properties',
        element: <Listings/>
      },
      {
        path: 'properties/:id',
        element: <PropertyDetails/>
      },
    ]
  }
])

function App() {

  return (
    <>
      <RouterProvider router={router}/>
      <Toaster/>
    </>
  )
}

export default App

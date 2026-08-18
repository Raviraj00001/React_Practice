# this for installing router
npm install react-router-dom


# how this work
there two Browserrouter and CreaterBrowser Router
# BrowserRouter
we have to import {BrowserRouter,Routes,Route}
then we have to wrap the components in which we want to do routing
<BrowserRouter>
<Routes>-->collection of routes
<Route path="/" element={<Component/>} if path is this ,render this element component
</Routes>
</BrowseRouter>

here we use Link not a href because a href render full page so we use Link to='/'
if wrap in main jsx then whole react app is in routing
Link aur NavLink dono React Router mein page reload kiye bina navigation ke liye use hote hain. Main difference: NavLink ko pata hota hai ki current route active hai ya nahi.
Agar /about par ho, Link automatically active styling provide nahi karta.

# NavLink
Navbar/menu ke liye useful hai because it gives you isActive.

# useParams
useParams() React Router ka hook hai jo URL ke dynamic parameter ko read karne ke liye use hota hai.
const {id}=useParam();

# useNavigate///very easy
cons navigate=useNavigate();
hmko chahiye ki koi action pr path ya url change ho jaye tu ham useNavigate use krenge
navigate('/about)

# Nested Routes,ek Routes ke andr ek route like dashboard ke andr resutl,mock test,history
/dashboard
/dashboard/profile
/dashboard/settings
/dashboard/jobs
   for that we have to use outlet in parent ,the link or component inside other url is child ,and that is parent,What is Outlet
   <Outlet /> basically bolta hai:

"Child route ka component yahan render karo."
Ek important point

Nested routing mein parent component normally always render hota hai, aur child component <Outlet /> ke andar render hota hai.
import { BrowserRouter, Routes, Route } from "react-router-dom";
# Syntax for BroswerRouter to create nested route
<!-- function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="jobs" element={<Jobs />} />
        </Route>

      </Routes>
    </BrowserRouter>
  ); -->
 # Syntax for createBrowserRouter
 <!-- const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },

  {
    path: "/dashboard",
    element: <Dashboard />,
    children: [
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "settings",
        element: <Settings />,
      },
      {
        path: "jobs",
        element: <Jobs />,
      },
    ],
  },
]); -->
 children ke paths mein / nahi hai:

 # CreatBrowser syntax
 createBrowserRouter approach

main.jsx:

import { createBrowserRouter, RouterProvider } from "react-router-dom";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
]);


ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);

createBrowserRouter() internally browser-based routing handle karta hai, aur RouterProvider us router ko app mein provide karta hai.

# {/* Wrong URL */}
<Route path="*" element={<NotFound />} />
  NotFound component erro 404

import { createBrowserRouter, RouterProvider } from "react-router";
import AdminLayout from "./layout/layout";
import Dashboard from "./pages/dashbosrd";
import Product from "./pages/product";
import Customer from "./pages/customer";
import NewProduct from "./pages/new_product";
import OrderRecord from "./pages/order_record";
import Profile from "./pages/profile";
import ChangePassword from "./pages/change_password";
import AdminList from "./pages/admin_list";
import AdminForm from "./pages/admin_form";
import Login from "./pages/login";
import ProtectedRoute from "./service/protected_route/ProtectedRoute";
import UpdateAdminForm from "./pages/update_admin_form";
import AddUser from "./pages/add_user";
import UpdateUser from "./pages/update_user";
// import Login from "./pages/login";

function App() {
  const router = createBrowserRouter([
    {

      element: <AdminLayout />,
      children: [

        {
          element: <ProtectedRoute />,
          children: [
            {
              index: true,
              path: "/",
              element: <Dashboard />,
            },
            {
              path: "/product",
              element: <Product />
            },
            {
              path: "/customer",
              element: <Customer />
            },
            {
              path: "/add_user",
              element: <AddUser />
            },
            {
              path: "/new_product",
              element: <NewProduct />
            },
            {
              path: "/order_record",
              element: <OrderRecord />
            },
            {
              path: "/profile",
              element: <Profile />
            },
            {
              path: "/change_password",
              element: <ChangePassword />
            },
            {
              path: "/admin",
              element: <AdminList />
            },
            {
              path: "/admin_form",
              element: <AdminForm />
            },
            {
              path: "/update_admin_form/:Admin_id",
              element: <UpdateAdminForm />
            },
            {
              path: "/update_user/:id",
              element: <UpdateUser />
            }
          ],
        }
      ]
    },
    {
      path: "/login",
      element: <Login />
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;

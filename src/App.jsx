import './App.css'

import {
  Routes,
  Route
} from "react-router-dom";

import Login from './Login'
import OtpVerification from './OtpVerification'
import Signup from './Signup'
import ForgetPassword from './ForgetPassword'
import Dashboard from './Dashboard'
import Products from './Products'
import ProductList from './ProductList'
import AddProduct from './AddProduct'
import EditProduct from './EditProduct'
import Profile from './Profile'
import Settings from './Settings'
import NotFound from './NotFound'

function App() {

  return (

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/otp-verification" element={<OtpVerification />} />

        <Route
          path="/forgot-password"
          element={<ForgetPassword />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/product-list"
          element={<ProductList />}
        />

        <Route
          path="/add-product"
          element={<AddProduct />}
        />

        <Route
          path="/edit-product"
          element={<EditProduct />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

  )
}

export default App
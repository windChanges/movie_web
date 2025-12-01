import React from "react";
import HomeTemplate from "./pages/HomeTemplate";
import Home from "./pages/HomeTemplate/Home";
import About from "./pages/HomeTemplate/About";
import ListMovie from "./pages/HomeTemplate/ListMovie";
import AdminTemplate from "./pages/AdminTemplate";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/AdminTemplate/Dashboard";
import AddUser from "./pages/AdminTemplate/AddUser";
import PageNotFound from "./pages/PageNotFound";
import renderRoutes from "./routes";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path="" element={<HomeTemplate></HomeTemplate>}>
          <Route path="" element={<Home></Home>} />
          <Route path="about" element={<About></About>} />
          <Route path="list-movie" element={<ListMovie></ListMovie>} />
        </Route>
        <Route path="admin" element={<AdminTemplate></AdminTemplate>}>
          <Route path="dash-board" element={<Dashboard></Dashboard>} />
          <Route path="add-user" element={<AddUser></AddUser>} />
        </Route>
        <Route path="*" element={<PageNotFound></PageNotFound>}/> */}
        {renderRoutes()}
      </Routes>
    </BrowserRouter>
  );
};

export default App;

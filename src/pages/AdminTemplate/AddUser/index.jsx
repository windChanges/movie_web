import React, { useState } from "react";
import { addUserService } from "./slice";
import { useDispatch, useSelector } from "react-redux";
const AddUser = () => {
  const [user, setUser] = useState({
    taiKhoan: "",
    matKhau: "",
    email: "",
    soDt: "",
    hoTen: "",
    maNhom: "GP01",
    maLoaiNguoiDung: "KhachHang",
  });

  const dispatch = useDispatch();

  const handleOnchange = (e) => {
   
    const { name, value } = e.target;
    setUser({
      ...user,
      [name]: value,
    });
  }

  const handleAddUser = (e) =>{
    e.preventDefault();
    dispatch(addUserService(user));
  }
  return (
    <div>
      <form className="max-w-sm mx-auto mt-10" onSubmit={handleAddUser}>
        <div className="mb-5">
          <label className="block mb-2.5 text-sm font-medium text-heading">
            Tài khoản
          </label>
          <input
            onChange={handleOnchange}
            type="text"
            name="taiKhoan"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="password"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Mật khẩu
          </label>
          <input
            onChange={handleOnchange}
            type="password"
            name="matKhau"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder="••••••••"
          />
        </div>
        <div className="mb-5">
          <label className="block mb-2.5 text-sm font-medium text-heading">
            Email
          </label>
          <input
            onChange={handleOnchange}
            type="email"
            name="email"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder="abc@gmail.com"
          />
        </div>
        <div className="mb-5">
          <label className="block mb-2.5 text-sm font-medium text-heading">
            Số điện thoại
          </label>
          <input
            onChange={handleOnchange}
            type="text"
            name="soDt"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
          />
        </div>
        <div className="mb-5">
          <label className="block mb-2.5 text-sm font-medium text-heading">
            Họ tên
          </label>
          <input
            onChange={handleOnchange}
            type="text"
            name="hoTen"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
          />
        </div>
        <button
          type="submit"
          className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          Add User
        </button>
      </form>
    </div>
  );
};

export default AddUser;

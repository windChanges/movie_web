import React from "react";
import { useState, useEffect, useMemo, useCallback } from "react";
import Child from "./child";
import Fruit from "./fruit";


const Hooks = () => {
  const [count, setCount] = useState(0);
  const [fruits,setFruits] = useState([
    {id:1,name:"Apple"},
    {id:2, name:"Banana"},
    {id:3,name:"Orange"},
  ]);
  console.log("Hooks component rendered");

  const getListData = () => {
    console.log("Request to Server get Data");
  };

  useEffect(() => {
    console.log("useEffect chay sau khi component render xong va chay 1 lan duy nhat - nếu mảng rỗng []");
    getListData();
  }, []);

  useEffect(()=>{
    console.log("Dependencies, chạy khi count thay đổi");
  },[count]);

  // useEffect(()=>{
  //   const interval = setInterval(()=>{
  //     console.log("Hello CyberSoft");
  //   },1000)
  //   return ()=>{
  //     // hủy theo dõi Interval
  //     clearInterval(interval);
  //     console.log("Component Destroy");
  //   }
  // },[])

  const renderCountUp = ()=>{
    let i =0;
    while(i<1000){
      i++;
    }
    console.log(i);
    return i;
  }

  const momomizedCountUp = useMemo(()=> renderCountUp(),[]);

  const renderNoti = ()=>{
    console.log("renderNoti called");
  };

  const memorizedRenderNoti = useCallback(renderNoti,[]);

  const handleDeleteFruit = (id) =>{
     setFruits((preFruits)=> preFruits.filter((fruit)=> fruit.id !==id));
  };

  const memorizedHandleDeleteFruit = useCallback(handleDeleteFruit,[]);

  return (
    <div>
      <h1>Hook</h1>
      <h2>Count: {count}</h2>
      <button
        type="button"
        onClick={() => setCount(count + 1)}
        className="py-5 px-10 bg-green-400 rounded-3xl mt-1 text-xl mb-5"
      >
        Increment
      </button>
      <h2>Count up: {momomizedCountUp}</h2>
      <hr className="mb-5"></hr>
      <Child renderNoti={memorizedRenderNoti}></Child>
      <hr className="mb-5 mt-5"></hr>
      <Fruit fruits={fruits} onDelete={memorizedHandleDeleteFruit}></Fruit>
    </div>
  );
};

export default Hooks;

import React from "react";
import { useState, useEffect } from "react";
import { useMagicColor } from "./useMagicColor";
const Cycle = () => {
  const color = useMagicColor();
  return <div className="h-30 w-30 rounded-[50%]"style={{backgroundColor: color}}></div>;
};

export default Cycle;

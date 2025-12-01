import React from 'react'
import {useState, useEffect } from 'react'
import { useMagicColor } from './useMagicColor';
const Square = () => {
    const color= useMagicColor();
  return (
    <div className='w-30 h-30 mx-auto mt-5' style={{backgroundColor:color}}></div>
  )
}

export default Square
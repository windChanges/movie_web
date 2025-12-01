import React from "react";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDetailMovie } from "./slice";
const DetailMovie = () => {
  const params = useParams();
  const { id } = params;
  const dispath = useDispatch();
  const state = useSelector((state) => state.detailMovieSlice);
  useEffect(() => {
    dispath(fetchDetailMovie(id));
  }, []);
  const {detail,schedule} = state.data ||{}
  console.log(state);
  return (
    <div>
      {/* <h1> Detail Movie - {state.data?.tenPhim}</h1> */}
       <h1> Detail Movie - {detail?.tenPhim}</h1>
    </div>
  );
};

export default DetailMovie;

import React from "react";
import { useEffect } from "react";
import Movie from "./Movie";
import { fetchListMovie } from "./slice";
import { useDispatch,useSelector } from "react-redux";
import Loader from "@components/Loader";
const ListMovie = () => {
  // const [state, setState] = useState({
  //   loading: false,
  //   data: null,
  //   error: null,
  // });

  const dispatch = useDispatch();
  const state = useSelector((state)=> state.listMovieReducer);

  useEffect(() => {
    // const fetchData = async () => {
    //   // pending
    //   setState({
    //     ...state,
    //     loading: true,
    //   });

    //   try {
    //     const result = await axios({
    //       url: "https://movienew.cybersoft.edu.vn/api/QuanLyPhim/LayDanhSachPhim?maNhom=GP01",
    //       method: "GET",
    //       headers: {
    //         TokenCybersoft:
    //           "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA5MCIsIkhldEhhblN0cmluZyI6IjI5LzA1LzIwMjYiLCJIZXRIYW5UaW1lIjoiMTc4MDAxMjgwMDAwMCIsIm5iZiI6MTc1MzAzMDgwMCwiZXhwIjoxNzgwMTYwNDAwfQ.KkGRtLpEsgoM4M_TapjOZIzvAwbay3QvXIwwN8XUqWk",
    //       },
    //     });
    //     // success
    //     setState({
    //       ...state,
    //       loading: false,
    //       data: result.data.content,
    //     });
    //   } catch (error) {
    //     console.log(error);
    //     // error
    //     setState({
    //       ...state,
    //       loading: false,
    //       error: error,
    //     });
    //   }
    // };
    // fetchData();
  dispatch(fetchListMovie())
  }, []);

  console.log(state);

  const renderListMovie = () => {
    const { data } = state;
    return data?.map((movie) => (
      <Movie key={movie.maPhim} data={movie}></Movie>
    ));
  };

  if (state.loading) {
    return <Loader></Loader>;
  }

  return <div className="container mx-auto grid grid-cols-4 gap-10">{renderListMovie()}</div>;
};

export default ListMovie;

import {configureStore} from "@reduxjs/toolkit"
import listMovieReducer from "./../pages/HomeTemplate/ListMovie/slice"
import detailMovieSlice from "./../pages/HomeTemplate/DetailMovie/slice"
import authReducer from "../pages/AdminTemplate/Auth/slice"
import addReducer from "../pages/AdminTemplate/AddUser/slice"
const store = configureStore({
    reducer:{
        // your  reducers here
        listMovieReducer,
        detailMovieSlice,
        authReducer,
        addReducer,
    }
})
export default store;
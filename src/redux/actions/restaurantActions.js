import api from "../../service/api";
import AT from "./actionTypes";

export const getRestaurants = () => async (dispatch) => {
    dispatch ({type:AT.REST_LOADING})

    api.get("/restaurants")

    .then((res) => dispatch({type:AT.REST_SUCCESS, payload:res.data}))

    .catch((err) => dispatch({type:AT.REST_ERROR, payload:err.message}))
}
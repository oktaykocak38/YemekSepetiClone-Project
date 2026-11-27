import { createStore, combineReducers, applyMiddleware } from "redux";
import cartReducer from './reducer/cartReducer';
import restaurantReducer from "./reducer/restaurantReducer";
import { thunk } from "redux-thunk";

const rootReducer = combineReducers({cartReducer,restaurantReducer})

const store = createStore(rootReducer,applyMiddleware(thunk))

export default store
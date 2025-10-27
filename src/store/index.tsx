import { createStore, combineReducers, applyMiddleware } from 'redux';
import { composeWithDevTools } from '@redux-devtools/extension';
import {thunk} from 'redux-thunk';
import { userReducer } from '../reducers/userReducers.jsx';
import { themeReducer } from '../reducers/themeReducer.jsx';
import { cartReducer } from '../reducers/cartReducer.jsx';

const rootReducer = combineReducers({
  user: userReducer,
  theme: themeReducer,
  cart: cartReducer,
});

export const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(thunk)),
);

import { ROLE } from "../constants/role.tsx";
import {type Action, SET_USER, LOGOUT} from "../actions/action-type.tsx";


const initialState = {
  role_id: ROLE.GUEST,
  login: null,
  session: null,
};

export const userReducer = (state = initialState, action:Action) => {
  switch (action.type) {
    case SET_USER: {
      return {
        ...state,
        ...action.payload,
      };
    }
    case LOGOUT: {
      return initialState;
    }
    default:
      return state;
  }
};

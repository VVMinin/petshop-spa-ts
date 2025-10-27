interface SetUserAction{
  type: typeof SET_USER //string
  payload?: object;
}

export interface LogoutAction{
  type: typeof LOGOUT; //string
  payload?: object;
}

export type Action = SetUserAction | LogoutAction;

// export const ACTION_TYPE = {
// 	SET_USER: 'SET_USER',
// 	LOGOUT: 'LOGOUT',
// };

export const SET_USER = 'SET_USER';
export const LOGOUT = 'LOGOUT';
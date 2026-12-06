import { legacy_createStore as createStore, combineReducers } from 'redux';

// ---- ACTION types: plain strings that name what happened
export const INCREMENT = 'counter/increment';
export const DECREMENT = 'counter/decrement';
export const RESET = 'counter/reset';
export const LOGIN_SUCCESS = 'auth/loginSuccess';
export const LOGOUT = 'auth/logout';

// ---- ACTION creators: functions that return an action object { type, payload }
export const increment = (step = 1) => ({ type: INCREMENT, payload: step });
export const decrement = (step = 1) => ({ type: DECREMENT, payload: step });
export const reset = () => ({ type: RESET });
export const loginSuccess = (token) => ({ type: LOGIN_SUCCESS, payload: token });
export const logout = () => ({ type: LOGOUT });

// ---- STATE: the initial shape of each slice
const initialCounter = { value: 0 };
const initialAuth = { token: null };

// ---- REDUCERS: (state, action) -> new state. Pure functions, no mutation.
function counterReducer(state = initialCounter, action) {
  switch (action.type) {
    case INCREMENT:
      return { ...state, value: state.value + action.payload };
    case DECREMENT:
      return { ...state, value: state.value - action.payload };
    case RESET:
      return initialCounter;
    default:
      return state;
  }
}

function authReducer(state = initialAuth, action) {
  switch (action.type) {
    case LOGIN_SUCCESS:
      return { ...state, token: action.payload };
    case LOGOUT:
      return initialAuth;
    default:
      return state;
  }
}

const rootReducer = combineReducers({ counter: counterReducer, auth: authReducer });

// ---- STORE: the single object that holds the whole state tree
export const store = createStore(rootReducer);

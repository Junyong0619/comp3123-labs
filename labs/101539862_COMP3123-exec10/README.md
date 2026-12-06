# Lab Exercise 10 - React Redux + JWT

**Junyong Choi (101539862) - COMP3123 Full Stack Development I**

A small application that demonstrates the six Redux concepts (state, store, reducer,
action, dispatch, subscribe) and JSON Web Token authentication.

- `server/` - Express API that signs and verifies a JWT
- `client/` - React (Vite) application that keeps its state in a Redux store

## What the application does

1. **Login** - the form sends the username and password to `POST /api/login`. The server
   answers with a signed JWT. The client dispatches `loginSuccess(token)` and the token
   is stored in the Redux store.
2. **Protected route** - `GET /api/profile` only answers when the request carries
   `Authorization: Bearer <token>`. The page has one button that sends the token (200)
   and one that does not (401).
3. **Counter** - four buttons dispatch `increment`, `decrement` and `reset` actions.
4. **Subscribe log** - a listener registered with `store.subscribe()` writes one line
   every time the state changes.

## How to run

Requires Node.js 20 or later.

```bash
# terminal 1 - API on http://localhost:5001
cd server
npm install
cp .env.example .env      # then set JWT_SECRET to any long random string
npm start

# terminal 2 - React app on http://localhost:5173
cd client
npm install
npm run dev
```

Demo account: username `student`, password `lab10pass`.

## Redux concepts

All of the Redux code is in [`client/src/store.js`](client/src/store.js).

| Concept | Meaning | Where it is in this project |
|---|---|---|
| **State** | One plain object that holds all the data of the application. It is read-only. | `{ counter: { value }, auth: { token } }` - `initialCounter`, `initialAuth` |
| **Store** | The object that holds the state. There is only one. It offers `getState()`, `dispatch()` and `subscribe()`. | `export const store = createStore(rootReducer)`; given to React with `<Provider store={store}>` in `main.jsx` |
| **Reducer** | A pure function `(state, action) => newState`. It never changes the old state, it returns a new object. | `counterReducer`, `authReducer`, joined with `combineReducers` |
| **Action** | A plain object that says what happened: `{ type, payload }`. | `increment(5)` returns `{ type: 'counter/increment', payload: 5 }`; `loginSuccess(token)`, `logout()` |
| **Dispatch** | The only way to change the state: `store.dispatch(action)` sends the action to the reducers. | `dispatch(increment())` in `CounterCard`, `dispatch(loginSuccess(data.token))` in `LoginCard` (`App.jsx`) |
| **Subscribe** | `store.subscribe(listener)` registers a function that runs after every dispatch. It returns a function that removes the listener. | `SubscribeCard` in `App.jsx`. `useSelector` uses the same mechanism to re-render components. |

Data flows in one direction:

```
button click -> dispatch(action) -> reducer(state, action) -> new state in the store
             -> subscribers are notified -> components read the new state and re-render
```

Redux Toolkit (`configureStore`, `createSlice`) is the recommended way to write Redux
today. I used the core `redux` package here on purpose, because action types, action
creators and reducers are all written by hand and each concept is easy to see.

## JWT concepts

A JWT is a string with three parts separated by dots: `header.payload.signature`.

- **Header** - the signing algorithm (`HS256`) and the type (`JWT`).
- **Payload** - the claims. This project uses `sub` (user id), `username`, `role`,
  `iat` (issued at) and `exp` (expiry).
- **Signature** - `HMACSHA256(base64url(header) + "." + base64url(payload), secret)`.
  Only the server knows the secret.

How it is used in [`server/index.js`](server/index.js):

1. `POST /api/login` checks the credentials and calls `jwt.sign(payload, secret, { expiresIn })`.
2. The client keeps the token and sends it in the `Authorization: Bearer <token>` header.
3. The `requireAuth` middleware calls `jwt.verify(token, secret)`. If the signature is
   wrong or the token has expired it throws, and the server answers 401.
4. The server does not store any session. The token itself is the proof (stateless).

Points to remember:

- The payload is encoded, **not encrypted**. Anyone can read it (the page decodes it
  with `atob`), so it must never contain a password or other secret.
- Nobody can change the payload without the secret, because the signature would no
  longer match.
- The token here expires after 5 minutes (`JWT_EXPIRES_IN=5m`) so that expiry is easy
  to try: wait 5 minutes, press **Call with token** and the answer is 401.
- The token lives only in memory (the Redux store). It is gone after a page refresh,
  and it is not readable from `localStorage` by an injected script.
- The secret is read from `.env`, which is not committed.

Limits of this demo: there is one hard-coded account and no database, no password
hashing and no refresh token. A real application needs all three.

## Screenshots

| | |
|---|---|
| Initial state | ![initial](screenshots/01_initial_state.png) |
| Protected route without a token: 401 | ![401](screenshots/02_protected_route_without_token_401.png) |
| Wrong password: 401 | ![wrong password](screenshots/03_login_wrong_password_401.png) |
| Login: token stored in the Redux store, payload decoded | ![login](screenshots/04_login_success_token_in_store.png) |
| Protected route with the token: 200 | ![200](screenshots/05_protected_route_with_token_200.png) |
| Counter actions and the subscribe log | ![counter](screenshots/06_counter_dispatch_and_subscribe_log.png) |
| Reset and logout | ![logout](screenshots/07_reset_and_logout.png) |

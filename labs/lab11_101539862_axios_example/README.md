# Lab 9 (Week 11) - Working with Axios and Fetch API

COMP3123 Full Stack Development I - Junyong Choi (101539862)

React app (Create React App) that fetches 10 random users from
`https://randomuser.me/api/?results=10` with axios and shows each one in a
react-bootstrap card (picture, username, gender, time zone, address, email,
birth date and age, register date, phone, cell).

## Files
- `src/PersonList.js` - useState/useEffect + axios request, loading/error states, maps users to cards
- `src/PersonCard.js` - one react-bootstrap Card per user
- `src/App.js` - page header + PersonList
- `src/index.js` - imports bootstrap CSS

## Run
```
npm install
npm start
```

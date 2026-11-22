import { useState, useEffect } from 'react';
import axios from 'axios';
import PersonCard from './PersonCard';

function PersonList() {
  const [persons, setPersons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios
      .get('https://randomuser.me/api/?results=10')
      .then((res) => {
        console.log(res.data);
        setPersons(res.data.results);
      })
      .catch((err) => {
        setError('Could not load users: ' + err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center mt-4">Loading users...</p>;
  }
  if (error) {
    return <p className="text-center text-danger mt-4">{error}</p>;
  }

  return (
    <div>
      {persons.map((person) => (
        <PersonCard key={person.login.uuid} person={person} />
      ))}
    </div>
  );
}

export default PersonList;
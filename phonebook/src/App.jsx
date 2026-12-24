import { useState, useEffect } from "react";
import personService from "./services/person";

import Filter from "./components/Filter";
import PersonList from "./components/PersonList";
import EntryForm from "./components/EntryForm";
import Notification from "./components/Notification";
import "./index.css";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [filter, setFilter] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    personService.getAllPeople().then((response) => setPersons(response));
  }, []);

  const handleName = (event) => setName(event.target.value);

  const handleNumber = (event) => setNumber(event.target.value);

  const handleChange = (event) => {
    setFilter(event.target.value);
    setPersons(
      persons.filter((person) =>
        person.name.toLowerCase().includes(event.target.value.toLowerCase()),
      ),
    );
  };

  const handleOnSubmit = (event) => {
    event.preventDefault();
    const newPerson = {
      name: name,
      number: number,
    };
    const existingPerson = persons.find(
      (person) => person.name === newPerson.name,
    );

    if (existingPerson) {
      if (
        window.confirm(
          `${name} is already added to phonebook, replace the old number with a new one?`,
        )
      )
        personService
          .updatePerson(existingPerson.id, newPerson)
          .then((response) =>
            setPersons(
              persons.map((person) => {
                person.id === response.id ? response : person;
              }),
            ),
          )
          .catch((error) => {
            setMessage(
              `Information of ${existingPerson.name} has already been removed from server`,
            );
            setIsError(true);
            setTimeout(() => {
              setMessage(null);
            }, 5000);
            persons.filter((person) => person.id !== existingPerson.id);
          });
    } else
      personService.create(newPerson).then((createdPerson) => {
        setPersons(persons.concat(createdPerson));
        setMessage(`Added ${createdPerson.name}`);
        setIsError(false);
        setTimeout(() => {
          setMessage(null);
        }, 5000);
      });
    setName("");
    setNumber("");
  };

  const handleOnDelete = (id) => {
    const personToDelete = persons.find((person) => person.id === id);
    if (window.confirm(`Delete ${personToDelete.name}?`)) {
      personService
        .deletePerson(id)
        .then((response) =>
          setPersons(persons.filter((person) => person.id !== response.id)),
        );
    }
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={message} isError={isError} />
      <Filter value={filter} onChange={handleChange} />
      <EntryForm
        name={name}
        number={number}
        numberHandler={handleNumber}
        nameHandler={handleName}
        onSubmit={handleOnSubmit}
      />
      <PersonList persons={persons} onDelete={handleOnDelete} />
    </div>
  );
};

export default App;

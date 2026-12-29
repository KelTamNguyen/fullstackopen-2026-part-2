import { useState, useEffect } from "react";
import personService from "./services/person";

import Filter from "./components/Filter";
import PersonList from "./components/PersonList";
import EntryForm from "./components/EntryForm";
import Notification from "./components/Notification";
import "./index.css";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [filter, setFilter] = useState("");
  const [notification, setNotification] = useState({ message: null });

  useEffect(() => {
    personService.getAllPeople().then((response) => setPersons(response));
  }, []);

  const triggerNotification = (message, isError = false) => {
    setNotification({ message, isError });
    setTimeout(() => {
      setNotification({ message: null });
    }, 5000);
  };

  const handleName = (event) => setNewName(event.target.value);

  const handleNumber = (event) => setNewNumber(event.target.value);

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
    const existingPerson = persons.find((person) => person.name === newName);

    if (existingPerson) {
      updatePerson(existingPerson);
      return;
    }

    personService
      .create({ name: newName, number: newNumber })
      .then((createdPerson) => {
        setPersons(persons.concat(createdPerson));
        triggerNotification(`Added ${createdPerson.name}`);
      })
      .catch((error) => {
        triggerNotification(error.response.data.error, true);
      });
    setNewName("");
    setNewNumber("");
  };

  const updatePerson = (person) => {
    const ok = window.confirm(
      `${newName} is already added to phonebook, replace the old number with a new one?`,
    );
    if (ok) {
      personService
        .updatePerson({ ...person, number: newNumber })
        .then((updatedPerson) => {
          setPersons(
            persons.map((p) => (p.id === updatedPerson.id ? updatedPerson : p)),
          );
          triggerNotification(`Phonenumber of ${updatedPerson.name} updated!`);
          setNewName("");
          setNewNumber("");
        })
        .catch((error) => {
          // triggerNotification(
          //   `Information of ${person.name} has already been removed from server`,
          //   true,
          // );
          // setPersons(persons.filter((p) => p.name !== person.name));
          triggerNotification(error.response.data.error, true);
        });
    }
  };

  const handleOnDelete = (person) => {
    if (window.confirm(`Delete ${person.name} ?`)) {
      personService
        .deletePerson(person.id)
        .then(() => setPersons(persons.filter((p) => p.id !== person.id)));

      triggerNotification(`Deleted ${person.name}`);
    }
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification notification={notification} />
      <Filter value={filter} onChange={handleChange} />
      <EntryForm
        name={newName}
        number={newNumber}
        numberHandler={handleNumber}
        nameHandler={handleName}
        onSubmit={handleOnSubmit}
      />
      <PersonList persons={persons} onDelete={handleOnDelete} />
    </div>
  );
};

export default App;

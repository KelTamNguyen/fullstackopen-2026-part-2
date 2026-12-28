const PersonList = ({ persons, onDelete }) => {
  // console.log(persons);

  return (
    <>
      <h2>Numbers</h2>
      {persons.map((person) => (
        <p key={person.id}>
          {person.name} {person.number}
          <button onClick={() => onDelete(person)}>delete</button>
        </p>
      ))}
    </>
  );
};

export default PersonList;

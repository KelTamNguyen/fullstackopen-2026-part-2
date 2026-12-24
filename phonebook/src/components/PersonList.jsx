const Person = (props) => {
  return (
    <p>
      {props.name} {props.number}
      <button onClick={() => handleOnDelete(id)}>delete</button>
    </p>
  );
};

const PersonList = ({ persons, onDelete }) => {
  return (
    <>
      <h2>Numbers</h2>
      {persons.map((person) => (
        <p key={person.id}>
          {person.name} {person.number}
          <button onClick={() => onDelete(person.id)}>delete</button>
        </p>
      ))}
    </>
  );
};

export default PersonList;

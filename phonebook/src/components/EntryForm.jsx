const EntryForm = ({ name, number, nameHandler, numberHandler, onSubmit }) => {
  return (
    <form>
      <div>
        name: <input onChange={nameHandler} value={name} />
      </div>
      <div>
        number: <input type="tel" onChange={numberHandler} value={number} />
      </div>
      <div>
        <button type="submit" onClick={onSubmit}>
          add
        </button>
      </div>
    </form>
  );
};

export default EntryForm;

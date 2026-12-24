const Filter = (props) => {
  const { onChange, value } = props;

  return (
    <div>
      filter shown with <input value={value} onChange={onChange} />
    </div>
  );
};

export default Filter;

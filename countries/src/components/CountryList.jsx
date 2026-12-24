import Weather from "./Weather.jsx";

const Country = ({ country }) => {
  return (
    <div>
      <h1>{country.name.common}</h1>
      <p>{`Capital ${country.capital}`}</p>
      <p>{`Area  ${country.area}`}</p>
      <h2>Languages</h2>
      <ul>
        {/* Why is the languages property an Object and not an Array? */}
        {Object.entries(country.languages).map(([key, value]) => (
          <li key={key}>{value}</li>
        ))}
      </ul>
      <img src={country.flags.svg} alt={country.flags.alt} />
      <Weather country={country} />
    </div>
  );
};

const CountryList = ({ countries, showCountry }) => {
  if (countries.length > 10)
    return <div>Too many matches, specify another filter</div>;
  else if (countries.length === 1) {
    const [country] = countries;
    return <Country country={country} />;
  } else
    return (
      <div>
        {countries.map((country) => (
          <div>
            {country.name.common}
            <button onClick={() => showCountry(country.name.common)}>
              Show
            </button>
          </div>
        ))}
      </div>
    );
};

export default CountryList;

import { useState, useEffect } from "react";
import CountryList from "./components/CountryList";

import axios from "axios";

function App() {
  const [query, setQuery] = useState("");
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    axios
      .get("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then((response) => {
        setCountries(response.data);
      });
  }, []);

  const matchingCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      find countries
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      {query === "" ? null : (
        <CountryList countries={matchingCountries} showCountry={setQuery} />
      )}
    </div>
  );
}

export default App;

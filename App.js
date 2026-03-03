import React, { useState } from "react";

function App() {
  const [countries, setCountries] = useState([]);
  const [countryName, setCountryName] = useState("");
  const [stateName, setStateName] = useState("");
  const [selectedCountryId, setSelectedCountryId] = useState("");

  // Add Country
  const addCountry = () => {
    if (!countryName) return;

    const newCountry = {
      id: Date.now(),
      name: countryName,
      states: []
    };

    setCountries([...countries, newCountry]);
    setCountryName("");
  };

  // Add State
  const addState = () => {
    if (!stateName || !selectedCountryId) return;

    const updatedCountries = countries.map((country) => {
      if (country.id === parseInt(selectedCountryId)) {
        return {
          ...country,
          states: [
            ...country.states,
            { id: Date.now(), name: stateName }
          ]
        };
      }
      return country;
    });

    setCountries(updatedCountries);
    setStateName("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Country & State Manager</h2>

      {/* Add Country */}
      <div>
        <h3>Add Country</h3>
        <input
          type="text"
          value={countryName}
          onChange={(e) => setCountryName(e.target.value)}
          placeholder="Enter Country Name"
        />
        <button onClick={addCountry}>Add Country</button>
      </div>

      <hr />

      {/* Add State */}
      <div>
        <h3>Add State</h3>
        <select
          value={selectedCountryId}
          onChange={(e) => setSelectedCountryId(e.target.value)}
        >
          <option value="">Select Country</option>
          {countries.map((country) => (
            <option key={country.id} value={country.id}>
              {country.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          value={stateName}
          onChange={(e) => setStateName(e.target.value)}
          placeholder="Enter State Name"
        />

        <button onClick={addState}>Add State</button>
      </div>

      <hr />

      {/* Display Data */}
      <div>
        <h3>All Countries & States</h3>
        {countries.map((country) => (
          <div key={country.id}>
            <h4>{country.name}</h4>
            <ul>
              {country.states.map((state) => (
                <li key={state.id}>{state.name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

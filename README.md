# Task-trueline-
country-state-manager/
│
├── public/
│   └── index.html
│
├── src/
│   ├── components/
│   │   ├── CountryForm.jsx
│   │   ├── StateForm.jsx
│   │   ├── CountryList.jsx
│   │   └── StateList.jsx
│   │
│   ├── hooks/
│   │   └── useCountryState.js
│   │
│   ├── App.js
│   ├── index.js
│   └── App.css
│
└── package.json


import { useState } from "react";

const useCountryState = () => {
  const [countries, setCountries] = useState([]);

  const addCountry = (name) => {
    if (!name) return;

    const newCountry = {
      id: Date.now(),
      name,
      states: [],
    };

    setCountries([...countries, newCountry]);
  };

  const addState = (countryId, stateName) => {
    if (!stateName) return;

    const updated = countries.map((country) =>
      country.id === countryId
        ? {
            ...country,
            states: [
              ...country.states,
              { id: Date.now(), name: stateName },
            ],
          }
        : country
    );

    setCountries(updated);
  };

  const deleteCountry = (id) => {
    setCountries(countries.filter((country) => country.id !== id));
  };

  const deleteState = (countryId, stateId) => {
    const updated = countries.map((country) =>
      country.id === countryId
        ? {
            ...country,
            states: country.states.filter(
              (state) => state.id !== stateId
            ),
          }
        : country
    );

    setCountries(updated);
  };

  return {
    countries,
    addCountry,
    addState,
    deleteCountry,
    deleteState,
  };
};

export default useCountryState;

import { useState } from "react";

const CountryForm = ({ addCountry }) => {
  const [countryName, setCountryName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addCountry(countryName);
    setCountryName("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Country</h3>
      <input
        type="text"
        placeholder="Enter country"
        value={countryName}
        onChange={(e) => setCountryName(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default CountryForm;



import { useState } from "react";

const StateForm = ({ countries, addState }) => {
  const [stateName, setStateName] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addState(Number(selectedCountry), stateName);
    setStateName("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add State</h3>

      <select
        value={selectedCountry}
        onChange={(e) => setSelectedCountry(e.target.value)}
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
        placeholder="Enter state"
        value={stateName}
        onChange={(e) => setStateName(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
};

export default StateForm;

import StateList from "./StateList";

const CountryList = ({
  countries,
  deleteCountry,
  deleteState,
}) => {
  return (
    <div>
      <h3>All Countries</h3>

      {countries.map((country) => (
        <div key={country.id} style={{ marginBottom: "20px" }}>
          <h4>
            {country.name}
            <button
              onClick={() => deleteCountry(country.id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </h4>

          <StateList
            states={country.states}
            countryId={country.id}
            deleteState={deleteState}
          />
        </div>
      ))}
    </div>
  );
};

export default CountryList;


const StateList = ({ states, countryId, deleteState }) => {
  return (
    <ul>
      {states.map((state) => (
        <li key={state.id}>
          {state.name}
          <button
            onClick={() =>
              deleteState(countryId, state.id)
            }
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default StateList;



import "./App.css";
import useCountryState from "./hooks/useCountryState";
import CountryForm from "./components/CountryForm";
import StateForm from "./components/StateForm";
import CountryList from "./components/CountryList";

function App() {
  const {
    countries,
    addCountry,
    addState,
    deleteCountry,
    deleteState,
  } = useCountryState();

  return (
    <div className="container">
      <h2>Country & State Manager</h2>

      <CountryForm addCountry={addCountry} />

      <hr />

      <StateForm
        countries={countries}
        addState={addState}
      />

      <hr />

      <CountryList
        countries={countries}
        deleteCountry={deleteCountry}
        deleteState={deleteState}
      />
    </div>
  );
}

export default App;


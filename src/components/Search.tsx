import { useState } from 'react';
import { countries } from '../utils/data';
import DropDown from './DropDown';
import './Search.css';

type CountryObject = {
  id: number;
  name: string;
};
const Search = () => {
  const [searchResult, setSearchResult] = useState([]);
  const [selectedItem, setSelectedItem] = useState<CountryObject>();
  const onInput = (e) => {
    const inputValue = e.target.value.toLowerCase();
    if (e.target.value) {
      const current = countries.filter((d) =>
        d.name?.toLowerCase().includes(inputValue)
      );
      setSearchResult(current.slice(0, 10));
    } else {
      setSearchResult([]);
    }
  };
  return (
    <main className="main-content">
      Auto Suggestion
      <input onChange={onInput} />
      <DropDown
        items={searchResult}
        onItemSelect={(it: { id: number; name: string }) => {
          setSelectedItem(it);
          setSearchResult([]);
        }}
      />
      Selected Item: {selectedItem?.name}
    </main>
  );
};

export default Search;

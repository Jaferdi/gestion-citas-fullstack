import React, { useState } from "react";
import InputText from "../InputText/InputText";

interface SearchComponentProps {
  onSearch: (query: string) => void;
}

const SearchComponent: React.FC<SearchComponentProps> = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query); 
  };

  return (
    <div className="flex items-center">
      <InputText
        id="search-input"
        value={searchQuery}
        onChange={handleChange}
        placeholder="Search..."
        className="w-full"
      />
    </div>
  );
};

export default SearchComponent;

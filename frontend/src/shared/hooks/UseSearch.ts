// src/shared/hooks/useSearch.ts
import { useState, useEffect } from "react";

export function useSearch<T>(
  items: T[],
  searchFields: (keyof T)[],
  initialItems: T[] = []
) {
  const [filteredItems, setFilteredItems] = useState<T[]>(initialItems);
  
  useEffect(() => {
    setFilteredItems(items);
  }, [items]);
  
  const handleSearch = (query: string) => {
    if (query.trim() === "") {
      setFilteredItems(items);
    } else {
      const filtered = items.filter((item) => {
        return searchFields.some((field) => {
          const value = item[field];
          if (value === null || value === undefined) return false;
          
          if (typeof value === "string") {
            return value.toLowerCase().includes(query.toLowerCase());
          } else if (typeof value === "number") {
            return value.toString().includes(query);
          } else if (typeof value === "object") {
            return Object.values(value).some(
              (nestedValue) => 
                nestedValue !== null && 
                nestedValue !== undefined && 
                nestedValue.toString().toLowerCase().includes(query.toLowerCase())
            );
          }
          return false;
        });
      });
      
      setFilteredItems(filtered);
    }
  };
  
  return { filteredItems, handleSearch, setFilteredItems };
}
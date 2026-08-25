"use client";

import { useId, useMemo, useRef, useState } from "react";
import { indiaStatesAndUTs, searchStates, type IndiaStateOrUT } from "@/lib/onboarding/india-states";

type StatePickerProps = {
  value?: string;
  onSelect: (stateCode: string) => void;
};

export function StatePicker({ value, onSelect }: StatePickerProps) {
  const listboxId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const selectedState = useMemo(
    () => indiaStatesAndUTs.find((state) => state.code === value),
    [value]
  );

  const results = useMemo(() => searchStates(query), [query]);

  function openList() {
    setIsOpen(true);
    setHighlightedIndex(0);
  }

  function choose(state: IndiaStateOrUT) {
    onSelect(state.code);
    setQuery("");
    setIsOpen(false);
    inputRef.current?.blur();
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!isOpen && (event.key === "ArrowDown" || event.key === "Enter")) {
      openList();
      return;
    }

    if (!isOpen) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((current) => Math.min(current + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex((current) => Math.max(current - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const match = results[highlightedIndex];

      if (match) {
        choose(match);
      }
    } else if (event.key === "Escape") {
      setIsOpen(false);
    }
  }

  return (
    <div className="state-picker">
      <label className="state-picker-label" htmlFor={`${listboxId}-input`}>
        State or Union Territory
      </label>
      <div className="state-picker-input-row">
        <input
          id={`${listboxId}-input`}
          ref={inputRef}
          className="state-picker-input"
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-autocomplete="list"
          autoComplete="off"
          placeholder={selectedState ? selectedState.name : "Search for your state or UT"}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            openList();
          }}
          onFocus={openList}
          onKeyDown={onKeyDown}
        />
        {selectedState && !isOpen && (
          <span className="state-picker-chip">{selectedState.name}</span>
        )}
      </div>

      {isOpen && (
        <ul className="state-picker-list" id={listboxId} role="listbox">
          {results.length === 0 && (
            <li className="state-picker-empty" aria-disabled="true">
              No matching state or UT
            </li>
          )}
          {results.map((state, index) => (
            <li
              key={state.code}
              role="option"
              aria-selected={state.code === value}
              data-highlighted={index === highlightedIndex}
              className="state-picker-option"
              onMouseEnter={() => setHighlightedIndex(index)}
              onMouseDown={(event) => {
                event.preventDefault();
                choose(state);
              }}
            >
              <span>{state.name}</span>
              <small>{state.type === "union_territory" ? "Union Territory" : "State"}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

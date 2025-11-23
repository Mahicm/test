import React, {
  useState,
  useRef,
  forwardRef,
  useImperativeHandle,
  useCallback,
  useTransition,
} from "react";

const SearchBar = forwardRef(function SearchBar({ onSearch, onLocate }, ref) {
  const [input, setInput] = useState("");
  const inputRef = useRef();
  const [isPending, startTransition] = useTransition();

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
  }));

  const handleSearch = useCallback(() => {
    if (!input) return;
    // use startTransition to mark UI updates as low priority
    startTransition(() => {
      onSearch(input.trim());
    });
  }, [input, onSearch, startTransition]);

  const handleLocateClick = useCallback(() => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported by this browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        onLocate(latitude, longitude);
      },
      (err) => {
        console.error(err);
        alert("Unable to get location");
      }
    );
  }, [onLocate]);

  return (
    <div className="mb-6 grid gap-3 sm:flex sm:items-center">
      <div className="flex-1 flex gap-2">
        <input
          ref={inputRef}
          aria-label="search-city"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") handleSearch(); }}
          placeholder="Enter city (e.g., Bangalore)"
          className="flex-1 p-3 rounded-md border shadow-sm"
        />
        <button onClick={handleSearch} className="px-4 py-2 rounded-md bg-sky-600 text-white">
          {isPending ? "Searching..." : "Search"}
        </button>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleLocateClick}
          className="px-3 py-2 rounded-md border bg-white shadow-sm"
        >
          Use my location
        </button>
      </div>
    </div>
  );
});

export default SearchBar;

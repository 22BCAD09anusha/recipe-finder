type Props = {
  search: string;
  setSearch: (value: string) => void;
};

function SearchBar({ search, setSearch }: Props) {
  return (
    <input
      type="text"
      placeholder="Search recipes..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: "12px",
        width: "300px",
        borderRadius: "10px",
      }}
    />
  );
}

export default SearchBar;
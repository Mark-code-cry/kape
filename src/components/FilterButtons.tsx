interface FilterButtonsProps {
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
}

const FilterButtons = ({ options, selected, onSelect }: FilterButtonsProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            selected === option
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-secondary text-secondary-foreground hover:bg-primary/20"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;

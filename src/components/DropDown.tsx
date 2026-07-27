import './DropDown.css';
const DropDown = ({
  items,
  onItemSelect,
}: {
  items: { id: number; name: string }[];
  onItemSelect: (it: { id: Number; name: String }) => void;
}) => {
  return (
    <div>
      {items.map((it) => (
        <div
          key={String(it.id)}
          className="drop-item"
          onClick={() => onItemSelect(it)}
        >
          {it.name}
        </div>
      ))}
    </div>
  );
};

export default DropDown;

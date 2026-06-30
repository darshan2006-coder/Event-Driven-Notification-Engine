function ToggleSwitch({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`
        relative h-8 w-14 rounded-full
        transition-all duration-300
        ${checked ? "bg-blue-600" : "bg-gray-300"}
      `}
    >
      <span
        className={`
         relative h-8 w-14 rounded-full
         transition-all duration-300
         hover:scale-105
         active:scale-95
         ${checked ? "bg-blue-600" : "bg-gray-300"}
        `}
      />
    </button>
  );
}

export default ToggleSwitch;
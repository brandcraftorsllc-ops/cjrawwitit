import { Minus, Plus } from './icons.jsx';

export default function QuantityStepper({ value, onChange, className, buttonClassName, iconClassName, valueClassName }) {
  return (
    <div className={`flex items-center border-2 ${className}`}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        aria-label="Decrease quantity"
        className={`flex items-center justify-center ${buttonClassName}`}
      >
        <Minus className={iconClassName} strokeWidth={3} />
      </button>
      <span className={`text-center font-mono ${valueClassName}`}>{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
        className={`flex items-center justify-center ${buttonClassName}`}
      >
        <Plus className={iconClassName} strokeWidth={3} />
      </button>
    </div>
  );
}

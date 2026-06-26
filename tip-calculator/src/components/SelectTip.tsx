import {
  useContext,
  useEffect,
  useState,
  type ChangeEvent,
  type FC,
} from 'react';
import { SelectedTipContext } from '../contexts/selectedTipContext';
import { isInputNumber } from '../utils/validation';

interface SelectTipTypes {
  value: number;
  custom: boolean;
  tipId: string;
}

const SelectTip: FC<SelectTipTypes> = ({ value, custom, tipId }) => {
  // const classes = 'w-full bg-secondary py-2 rounded-md text-white text-inputs';

  const { selectedTip, setSelectedTip } = useContext(SelectedTipContext)!;
  const [inputValue, setInputValue] = useState<number | null>(null);

  const selected = tipId === selectedTip.tipId;

  const handleClick = async () => {
    setSelectedTip({ tipId: tipId, tipValue: value });
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const stringValue = e.target.value;
    const numeric = stringValue === '' ? null : Number(stringValue);

    setInputValue(numeric);
    setSelectedTip({ tipId: tipId, tipValue: numeric ?? 0 });
  };

  useEffect(() => {
    if (selectedTip.tipId !== tipId && custom) {
      setInputValue(null);
    }
  }, [selectedTip.tipId, custom, tipId]);

  return (
    <>
      {custom ? (
        <input
          type="number"
          inputMode="numeric"
          pattern="[0-9]+"
          placeholder="Custom"
          className={`input placeholder:text-accent-500 focus-visible:border  ${
            inputValue ? 'border-accent-400!' : ''
          }`}
          value={inputValue ?? ''}
          onBeforeInput={isInputNumber}
          onChange={handleInputChange}
        />
      ) : (
        <button
          className={`${
            selected ? 'bg-primary text-secondary' : 'bg-secondary text-white'
          } max-lg:w-full py-2 rounded-md  text-inputs cursor-pointer hover:bg-accent-200 hover:text-secondary transition-all duration-150 ease-in`}
          onClick={handleClick}
        >
          {value}%
        </button>
      )}
    </>
  );
};

export default SelectTip;

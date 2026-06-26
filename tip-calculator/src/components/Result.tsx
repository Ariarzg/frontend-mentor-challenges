import { useContext, type FC } from 'react';
import { SelectedTipContext } from '../contexts/selectedTipContext';

interface ResultPropsType {
  bill: number | null;
  peopleCount: number | null;
  onReset: () => void;
}

const calculateTip = (bill: number, tipPercent: number): number => {
  return Math.round(((bill * tipPercent) / 100) * 100) / 100;
};

const calculateTotal = (bill: number, tipPercent: number): number => {
  const tip = calculateTip(bill, tipPercent);
  return bill + tip;
};

const Result: FC<ResultPropsType> = ({ bill, peopleCount, onReset }) => {
  const { selectedTip, setSelectedTip } = useContext(SelectedTipContext)!;

  const tipPercent = selectedTip.tipValue;

  const shouldCalculate = bill && peopleCount;

  return (
    <div className="w-full lg:max-w-[45%] bg-secondary p-6 lg:p-10 pt-10 lg:pt-14 rounded-xl flex flex-col gap-10 lg:justify-between">
      <div className="flex flex-col gap-6">
        <div className="flex justify-between">
          <div>
            <p className="text-white">Tip Amount</p>
            <p className="text-accent-500 text-sm">/ person</p>
          </div>
          <div className="text-3xl lg:text-5xl text-primary">
            {shouldCalculate
              ? '$' +
                Math.round(
                  (calculateTip(bill, tipPercent) / peopleCount) * 100
                ) /
                  100
              : '$0.00'}
          </div>
        </div>
        <div className="flex justify-between">
          <div>
            <p className="text-white">Total</p>
            <p className="text-accent-500 text-sm">/ person</p>
          </div>
          <div className="text-3xl lg:text-5xl text-primary">
            {shouldCalculate
              ? '$' +
                Math.round(
                  (calculateTotal(bill, tipPercent) / peopleCount) * 100
                ) /
                  100
              : '$0.00'}
          </div>
        </div>
      </div>

      <button
        className="w-full text-center bg-primary py-2 text-secondary rounded-sm text-inputs disabled:opacity-30"
        onClick={() => {
          onReset();
          setSelectedTip({ tipId: '', tipValue: 0 });
        }}
        disabled={!shouldCalculate}
      >
        RESET
      </button>
    </div>
  );
};

export default Result;

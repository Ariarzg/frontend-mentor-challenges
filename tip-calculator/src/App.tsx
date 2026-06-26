import { PiCurrencyDollarBold } from 'react-icons/pi';
import SelectTip from './components/SelectTip';
import { FaUser } from 'react-icons/fa';
import { isInputDecimalNumber, isInputNumber } from './utils/validation';
import Result from './components/Result';
import { useState, type ChangeEvent } from 'react';

const App = () => {
  const [bill, setBill] = useState<number | null>(null);
  const [peopleCount, setPeopleCount] = useState<number | null>(null);

  const onReset = () => {
    setBill(null);
    setPeopleCount(null);
  };

  const handleBillChange = (e: ChangeEvent<HTMLInputElement>) => {
    const stringValue = e.target.value;
    const numeric = stringValue === '' ? null : Number(stringValue);

    setBill(numeric);
  };

  const handlePeopleCountChange = (e: ChangeEvent<HTMLInputElement>) => {
    const stringValue = e.target.value;
    const numeric = stringValue === '' ? null : Number(stringValue);

    setPeopleCount(numeric);
  };

  const isPeopleCountInvalid = (): boolean => {
    return peopleCount === 0;
  };

  return (
    <div className="bg-accent-200 w-full min-h-svh flex flex-col font-spacemono font-default items-center lg:justify-center lg:gap-16">
      <div className="my-12 lg:my-0">
        <div className="tracking-[0.4rem] text-accent-500 text-inputs">
          SPLI
        </div>
        <div className="tracking-[0.4rem] text-accent-500 text-inputs">
          TTER
        </div>
      </div>

      <section className="bg-white max-lg:w-full lg:max-w-5xl lg:h-fit rounded-t-3xl lg:rounded-3xl px-6 py-10 lg:p-10 flex flex-col lg:flex-row gap-8">
        <div className="w-full lg:max-w-[55%] px-2 flex flex-col gap-8 h-fit">
          <div id="bill" className="grid gap-2">
            <div className="label">Bill</div>
            <div className="relative">
              <PiCurrencyDollarBold className="input-icon" />
              <input
                type="number"
                inputMode="numeric"
                placeholder="0"
                className="input"
                value={bill ?? ''}
                onBeforeInput={isInputDecimalNumber}
                onChange={handleBillChange}
              />
            </div>
          </div>
          <div id="tip-select" className="grid gap-2">
            <div className="label">Select Tip %</div>
            <div className="grid grid-rows-3 grid-cols-2 gap-4 lg:grid-rows-2 lg:grid-cols-3">
              <SelectTip value={5} custom={false} tipId="tip-5" />
              <SelectTip value={10} custom={false} tipId="tip-10" />
              <SelectTip value={15} custom={false} tipId="tip-15" />
              <SelectTip value={25} custom={false} tipId="tip-25" />
              <SelectTip value={50} custom={false} tipId="tip-50" />
              <SelectTip value={0} custom={true} tipId="custom" />
            </div>
          </div>
          <div id="people-count" className="grid gap-2">
            <div className="flex justify-between">
              <div className="label">Number of People</div>
              {isPeopleCountInvalid() && (
                <div className="label text-rose-600!">Can't be zero</div>
              )}
            </div>
            <div className="relative">
              <FaUser className="input-icon" />
              <input
                type="number"
                placeholder="0"
                className={`input ${
                  isPeopleCountInvalid() ? 'border-rose-600!' : ''
                }`}
                value={peopleCount ?? ''}
                onBeforeInput={isInputNumber}
                onChange={handlePeopleCountChange}
              />
            </div>
          </div>
        </div>
        <Result bill={bill} peopleCount={peopleCount} onReset={onReset} />
      </section>
    </div>
  );
};

export default App;

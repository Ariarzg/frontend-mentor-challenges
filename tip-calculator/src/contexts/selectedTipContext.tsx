import { createContext, useState, type FC, type ReactNode } from 'react';

interface TipType {
  tipId: string;
  tipValue: number;
}

interface ContextType {
  selectedTip: TipType;
  setSelectedTip: React.Dispatch<React.SetStateAction<TipType>>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const SelectedTipContext = createContext<ContextType | null>(null);

const SelectedTipProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedTip, setSelectedTip] = useState<TipType>({
    tipId: 'tip-15',
    tipValue: 15,
  });

  return (
    <>
      <SelectedTipContext.Provider value={{ selectedTip, setSelectedTip }}>
        {children}
      </SelectedTipContext.Provider>
    </>
  );
};

export default SelectedTipProvider;

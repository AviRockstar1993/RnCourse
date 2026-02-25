import { createContext, useReducer } from 'react';

const dummy_data = [
  {
    id: 'e1',
    description: 'Groceries',
    amount: 54.99,
    date: new Date(2026, 1, 20),
  },
  {
    id: 'e2',
    description: 'Electricity Bill',
    amount: 120.5,
    date: new Date(2025, 11, 25),
  },
  {
    id: 'e3',
    description: 'Internet Recharge',
    amount: 45.0,
    date: new Date(2026, 1, 25),
  },
  {
    id: 'e4',
    description: 'Restaurant',
    amount: 32.75,
    date: new Date(2025, 10, 7),
  },
  {
    id: 'e5',
    description: 'Petrol',
    amount: 60.0,
    date: new Date(2026, 1, 20),
  },
  {
    id: 'e6',
    description: 'Chocolates',
    amount: 51.7,
    date: new Date(2026, 0, 12),
  },
  {
    id: 'e7',
    description: 'Electricity Bill',
    amount: 1200.5,
    date: new Date(2025, 6, 21),
  },
  {
    id: 'e8',
    description: 'Internet Recharge',
    amount: 455.0,
    date: new Date(2026, 8, 17),
  },
  {
    id: 'e9',
    description: 'Restaurant',
    amount: 324.75,
    date: new Date(2025, 5, 17),
  },
  {
    id: 'e10',
    description: 'Petrol',
    amount: 32.0,
    date: new Date(2025, 4, 14),
  },
];

export const ExpanseContext = createContext({
  expanses: [],
  addExpanse: ({ description, amount, date }: any) => {},
  updateExpanse: (id: number, { description, amount, date }: any) => {},
  deleteExpanse: (id: any) => {},
});

const ExpanseReducer = (state: any, action: any) => {
  switch (action.type) {
    case 'ADD':
      const id = new Date().toString() + Math.random().toString();
      return [{ ...action.payload, id: id }, ...state];
    case 'UPDATE':
      const updateExansesIndex = state.findIndex(
        (expanse: any) => expanse.id === action.payload.id,
      );
      const updateableExpanse = state[updateExansesIndex];
      const updatedItem = { ...updateableExpanse, ...action.payload.data };
      const updateExpanses = [...state];
      updateExpanses[updateExansesIndex] = updatedItem;
      return updateExpanses;
    case 'DELETE':
      return state.filter((expanses: any) => expanses.id !== action.payload);
    default:
      return state;
  }
};

const ExpansesProvider = ({ children }: any) => {
  const [expanseState, dispatch] = useReducer(ExpanseReducer, dummy_data);
  const addExpanse = (expanseData: any) => {
    dispatch({ type: 'ADD', payload: expanseData });
  };
  const deleteExpanse = (id: number) => {
    dispatch({ type: 'DELETE', payload: id });
  };
  const updateExpanse = (id: number, expanseData: any) => {
    dispatch({ type: 'UPDATE', payload: { id: id, data: expanseData } });
  };

  const value: any = {
    expanses: expanseState,
    addExpanse: addExpanse,
    deleteExpanse: deleteExpanse,
    updateExpanse: updateExpanse,
  };

  return (
    <ExpanseContext.Provider value={value}>{children}</ExpanseContext.Provider>
  );
};
export default ExpansesProvider;

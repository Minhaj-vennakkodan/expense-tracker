import { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { useAuth } from './AuthContext';

const CurrencyContext = createContext();

export const useCurrency = () => {
  return useContext(CurrencyContext);
};

export const currencySymbols = {
  USD: '$',
  INR: '₹',
  EUR: '€',
  GBP: '£',
  AED: 'د.إ',
  SAR: '﷼',
  JPY: '¥'
};

export const CurrencyProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [currency, setCurrencyState] = useState(() => {
    return localStorage.getItem('user_currency') || 'USD';
  });

  useEffect(() => {
    if (!currentUser) return;

    // Listen to Firestore changes for user settings
    const docRef = doc(db, 'users', currentUser.uid);
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists() && docSnap.data().currency) {
        const dbCurrency = docSnap.data().currency;
        setCurrencyState(dbCurrency);
        localStorage.setItem('user_currency', dbCurrency);
      }
    }, (error) => {
      console.error("Error loading currency from Firestore:", error);
    });

    return unsubscribe;
  }, [currentUser]);

  const changeCurrency = async (newCurrency) => {
    if (!currencySymbols[newCurrency]) return;
    
    setCurrencyState(newCurrency);
    localStorage.setItem('user_currency', newCurrency);

    if (currentUser) {
      try {
        const docRef = doc(db, 'users', currentUser.uid);
        await setDoc(docRef, { currency: newCurrency }, { merge: true });
      } catch (error) {
        console.error("Error saving currency to Firestore:", error);
      }
    }
  };

  const currencySymbol = currencySymbols[currency] || '$';

  return (
    <CurrencyContext.Provider value={{ currency, currencySymbol, changeCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
};

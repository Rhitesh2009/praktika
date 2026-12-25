import React, { createContext, useState } from 'react';

export const ParkingContext = createContext();

export function ParkingProvider({ children }) {
  const [savedParking, setSavedParking] = useState(null);
  const [parkingHistory, setParkingHistory] = useState([]);

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [mapType, setMapType] = useState('standard');

  const saveParking = (parking) => {
    setSavedParking(parking);
    setParkingHistory((previous) => [
      parking,
      ...previous,
    ]);
  };

  return (
    <ParkingContext.Provider
      value={{
        savedParking,
        parkingHistory,
        saveParking,
        notificationsEnabled,
        setNotificationsEnabled,
        mapType,
        setMapType,
      }}
    >
      {children}
    </ParkingContext.Provider>
  );
}
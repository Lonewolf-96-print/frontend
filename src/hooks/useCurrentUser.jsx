import React, { createContext, useContext, useState} from 'react';
import { useNavigate } from 'react-router-dom';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};



export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState({
    "name" :"",
    "email" :"",
    "password":""
  });
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [salons, setSalons] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all-locations');
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const navigate = useNavigate();

  const value= {
    currentUser,
    setCurrentUser,
    salons,
    setSalons,
    bookings,
    setBookings,
    searchQuery,
    setSearchQuery,
    selectedLocation,
    setSelectedLocation,
    isFormOpen,
    setIsFormOpen,
    navigate
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};






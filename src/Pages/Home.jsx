import React, { useState, useEffect } from 'react';
import RoomCard from '../components/RoomCard.jsx';
import AllocationResult from './AllocationResult.jsx';
import AboutUs from '../components/AboutUs.jsx';
import Hero from '../components/Hero.jsx';
import ContactSection from '../components/ContactSection.jsx';
import ServicesSection from '../components/ServicesSection.jsx';
import useFetch from '../hooks/useFetch.js';

export default function Home() {
  const [hostels, setHostels] = useState([]);
  const [user, setUser] = useState(null);
  const [allocation, setAllocation] = useState(null);

  const { data: roomData, loading: roomsLoading } = useFetch('https://hostel-management-system-backend-2o9z.onrender.com/api/rooms/available');

  useEffect(() => {
    // When room data is fetched, update the local hostels state
    if (roomData?.rooms) {
      setHostels(roomData.rooms);
    }
  }, [roomData]);

  const handleRegister = (userData) => {
    setUser(userData);
  };

  const handleAllocation = (selectedHostel) => {
    const availableCount = selectedHostel.availableBunks !== undefined ? selectedHostel.availableBunks : selectedHostel.available;
    if (availableCount > 0) {
      const updatedHostels = hostels.map(h => 
        (h._id || h.id) === (selectedHostel._id || selectedHostel.id) ? { ...h, availableBunks: availableCount - 1 } : h
      );
      setHostels(updatedHostels);
      
      setAllocation({
        student: user,
        hostel: selectedHostel,
        date: new Date().toLocaleDateString()
      });
    }
  };

  const resetSystem = () => {
    setUser(null);
    setAllocation(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {!user ? (
        <>
          <Hero />
          <AboutUs />
          <ServicesSection />
          <ContactSection />
    
        </>
      ) : !allocation ? (
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Available Hostels</h2>
              <p className="text-gray-600">Welcome, {user.fullName} ({user.gender})</p>
            </div>
            <button onClick={() => setUser(null)} className="text-sm text-red-600 hover:underline">Cancel</button>
          </div>
        {roomsLoading ? (
          <div className="flex justify-center items-center h-64 space-x-2">
            <div className="w-4 h-4 bg-green-900 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-4 h-4 bg-green-900 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-4 h-4 bg-green-900 rounded-full animate-bounce"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
            {hostels.map(hostel => (
              <RoomCard key={hostel._id || hostel.id} hostel={hostel} userGender={user.gender} onAllocate={handleAllocation} />
            ))}
          </div>
        )}
        </div>
      ) : (
        <div className="container mx-auto px-4 py-8">
          <AllocationResult allocation={allocation} onReset={resetSystem} />
        </div>
      )}

    </div>
  );
}
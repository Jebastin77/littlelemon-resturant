import { useReducer } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Homepage from "./pages/Homepage";
import BookingsPage from "./pages/BookingsPage";
import ConfirmedBooking from "./pages/ConfirmedBooking";
import { initializeTimes, timesReducer } from "./hooks/timesReducer";

export default function Main() {
  const [availableTimes, dispatch] = useReducer(timesReducer, null, initializeTimes);

  const handleDateChange = (dateString) => {
    dispatch({ type: "UPDATE_TIMES", payload: dateString });
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route
          path="/bookings"
          element={
            <BookingsPage
              availableTimes={availableTimes}
              onDateChange={handleDateChange}
            />
          }
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
      </Routes>
      <Footer />
    </>
  );
}

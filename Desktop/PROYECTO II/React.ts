import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Payments from "./pages/Payments";
import Alerts from "./pages/Alerts";
import Feedback from "./pages/Feedback";
import Voting from "./pages/Voting";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Toaster />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/voting" element={<Voting />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
import React from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "../components/CheckoutForm";

const stripePromise = loadStripe("tu_clave_publica_de_stripe");

const Payments = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Pago de cuotas</h1>
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
};

export default Payments;
*/

// CheckoutForm.jsx
/*
import React from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import toast from "react-hot-toast";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    const result = await stripe.createToken(card);

    if (result.error) {
      toast.error(result.error.message);
    } else {
      toast.success("Pago simulado con éxito");
      console.log("Token generado:", result.token);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <CardElement className="border p-4 rounded" />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Pagar
      </button>
    </form>
  );
};

export default CheckoutForm;
*/

// Ejemplo de Alerts.jsx usando Firebase Cloud Messaging
/*
import React, { useEffect, useState } from "react";
import { getMessaging, onMessage } from "firebase/messaging";
import { app } from "../firebaseConfig";
import toast from "react-hot-toast";

const Alerts = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const messaging = getMessaging(app);
    onMessage(messaging, (payload) => {
      toast.success(payload.notification.title);
      setMessages((prev) => [...prev, payload.notification]);
    });
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Notificaciones importantes</h1>
      <ul className="space-y-2">
        {messages.map((msg, i) => (
          <li key={i} className="p-4 bg-yellow-100 border rounded">
            <strong>{msg.title}</strong>: {msg.body}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Alerts;
*/

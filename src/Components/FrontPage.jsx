import { useState } from "react";

export default function FrontPage({ setUser }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = () => {
    if (phone.length !== 10) {
      alert("Phone number must be 10 digits");
      return;
    }

    setUser({ name, phone });
  };

  return (
    <div className="page front">
      <h1>Hotel Name </h1>
      <p>Fresh & tasty food every day</p>

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="tel"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <button onClick={handleSubmit}>
        View Menu
      </button>
    </div>
  );
}

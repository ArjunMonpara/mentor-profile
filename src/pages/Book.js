
import React, { useState } from "react";
import axios from "axios";

import mentor from "../data/mentor";

function Book() {
  const [name, setName] = useState("");
  const [session, setSession] = useState("");
  const [slot, setSlot] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        {
          learnerName: name,
          session: session,
          preferredSlot: slot
        }
      );

      setMessage(`Booking received, ref ${response.data.id}`);

      setName("");
      setSession("");
      setSlot("");
    } catch (error) {
      setMessage("Booking failed, try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Book a Session</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Learner Name:</label>
          <br />

          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            placeholder="Enter your name"
          />
        </div>

        <br />

        <div>
          <label>Choose Session:</label>
          <br />

          <select
            value={session}
            onChange={(event) => setSession(event.target.value)}
            required
          >
            <option value="">Select a session</option>

            {mentor.sessions.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title} - ₹{item.fee}
              </option>
            ))}
          </select>
        </div>

        <br />

        <div>
          <label>Preferred Slot:</label>
          <br />

          <select
            value={slot}
            onChange={(event) => setSlot(event.target.value)}
            required
          >
            <option value="">Select preferred slot</option>
            <option value="Morning">Morning</option>
            <option value="Afternoon">Afternoon</option>
            <option value="Evening">Evening</option>
          </select>
        </div>

        <br />

        <button type="submit" disabled={loading}>
          {loading ? "Booking..." : "Book Now"}
        </button>
      </form>

      {message && (
        <p
          style={{
            color: message.startsWith("Booking received") ? "green" : "red"
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}

export default Book;

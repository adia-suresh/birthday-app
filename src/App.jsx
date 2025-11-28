import { useState } from "react";

export default function App() {

  const students = [
    { name: "Ananya", dob: "2003-11-28" },
    { name: "Rahul", dob: "2004-03-12" },
    { name: "Priya", dob: "2003-11-28" },
    { name: "Meera", dob: "2004-07-05" },
    { name: "Aditya", dob: "2003-01-19" },
    { name: "Kiran", dob: "2004-11-28" },
    { name: "Rohit", dob: "2003-08-09" },
    { name: "Sneha", dob: "2004-02-14" },
    { name: "Kavya", dob: "2003-12-01" },
    { name: "Vishal", dob: "2004-10-21" }
  ];

  const [toast, setToast] = useState("");

  const isBirthdayToday = (dob) => {
    const t = new Date();
    const d = new Date(dob);
    return t.getDate() === d.getDate() && t.getMonth() === d.getMonth();
  };

  const checkBirthdays = () => {
    let found = false;

    students.forEach(s => {
      if (isBirthdayToday(s.dob)) {
        showToast(`🎉 Today is ${s.name}'s Birthday!`);
        found = true;
      }
    });

    if (!found) showToast("🎂 No birthdays today.");
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>🎓 Student Birthday Reminder</h2>
        <p style={styles.text}>Click the button to check birthdays!</p>
        <button style={styles.btn} onClick={checkBirthdays}>Check Birthdays</button>
      </div>

      {toast && (
        <div style={styles.toast}>
          {toast}
        </div>
      )}
    </div>
  );
}

const styles = {
page: {
  height: "100vh",
  width: "100%",
  backgroundColor: "#E3F2FD",   // simple light blue background
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "Arial"
},


  card: {
    width: "350px",
    padding: "25px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    textAlign: "center"
  },

  title: {
    marginBottom: "10px",
    color: "#333"
  },

  text: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "20px"
  },

  btn: {
    padding: "10px 18px",
    background: "#4CAF50",
    border: "none",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px"
  },

  toast: {
    position: "fixed",
    bottom: "30px",
    right: "30px",
    background: "#c22cccff",
    color: "white",
    padding: "18px 28px",     // BIGGER TOAST
    fontSize: "18px",         // BIGGER TEXT
    borderRadius: "10px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.3)"
  }
};

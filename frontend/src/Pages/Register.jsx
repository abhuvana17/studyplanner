import { useState } from "react";
import { TextField, Button, Card, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    const res = await fetch("http://localhost:8080/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const msg = await res.text();
    alert(msg);
    navigate("/");
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 80 }}>
      <Card style={{ padding: 30, width: 350 }}>
        <Typography variant="h5">Register</Typography>

        <TextField fullWidth label="Name" margin="normal"
          onChange={(e) => setName(e.target.value)} />

        <TextField fullWidth label="Email" margin="normal"
          onChange={(e) => setEmail(e.target.value)} />

        <TextField fullWidth type="password" label="Password" margin="normal"
          onChange={(e) => setPassword(e.target.value)} />

        <Button fullWidth variant="contained" onClick={handleRegister}>
          Register
        </Button>
      </Card>
    </div>
  );
}
import { useState } from "react";
import { TextField, Button, Card, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await fetch("http://localhost:8080/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const token = await res.text();

    if (token.startsWith("ey")) {
      localStorage.setItem("token", token);
      navigate("/dashboard");
    } else {
      alert(token);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 80 }}>
      <Card style={{ padding: 30, width: 350 }}>
        <Typography variant="h5">Login</Typography>

        <TextField fullWidth label="Email" margin="normal"
          onChange={(e) => setEmail(e.target.value)} />

        <TextField fullWidth type="password" label="Password" margin="normal"
          onChange={(e) => setPassword(e.target.value)} />

        <Button fullWidth variant="contained" onClick={handleLogin}>
          Login
        </Button>

        <p
          style={{ cursor: "pointer", color: "blue" }}
          onClick={() => navigate("/register")}
        >
          Create account
        </p>
      </Card>
    </div>
  );
}
import { useState, useEffect } from "react";
import { TextField, Button, Card, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [subjects, setSubjects] = useState("");
  const [hours, setHours] = useState("");
  const [result, setResult] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/");
    }
  }, []);

  const generatePlan = async () => {
    const res = await fetch("http://localhost:8080/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + localStorage.getItem("token"),
      },
      body: JSON.stringify({ subjects, hours }),
    });

    const data = await res.text();
    setResult(data);
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 40 }}>
      <Card style={{ padding: 30, width: 500 }}>
        <Typography variant="h5">AI Study Planner 📚</Typography>

        <TextField fullWidth label="Subjects" margin="normal"
          onChange={(e) => setSubjects(e.target.value)} />

        <TextField fullWidth label="Hours per day" margin="normal"
          onChange={(e) => setHours(e.target.value)} />

        <Button fullWidth variant="contained" onClick={generatePlan}>
          Generate Plan
        </Button>

        <pre style={{ marginTop: 20 }}>{result}</pre>
      </Card>
    </div>
  );
}
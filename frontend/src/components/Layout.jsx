import { Box, AppBar, Toolbar, Typography, Drawer, List, ListItem, ListItemText } from "@mui/material";
import { useNavigate } from "react-router-dom";

const drawerWidth = 220;

export default function Layout({ children }) {
  const navigate = useNavigate();

  return (
    <Box sx={{ display: "flex" }}>
      
      {/* TOP NAVBAR */}
      <AppBar position="fixed" sx={{ background: "#0f172a" }}>
        <Toolbar>
          <Typography variant="h6">📚 AI Study Planner</Typography>
        </Toolbar>
      </AppBar>

      {/* SIDEBAR */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            background: "#111827",
            color: "white",
            marginTop: 8,
          },
        }}
      >
        <List>
          <ListItem button onClick={() => navigate("/dashboard")}>
            <ListItemText primary="Dashboard" />
          </ListItem>

          <ListItem button onClick={() => navigate("/")}>
            <ListItemText primary="Login" />
          </ListItem>

          <ListItem button onClick={() => navigate("/register")}>
            <ListItemText primary="Register" />
          </ListItem>
        </List>
      </Drawer>

      {/* MAIN CONTENT */}
      <Box component="main" sx={{ flexGrow: 1, p: 3, marginTop: 8 }}>
        {children}
      </Box>
    </Box>
  );
}
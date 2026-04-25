import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/fira-sans/300.css";
import "@fontsource/fira-sans/400.css";
import "@fontsource/fira-sans/500.css";
import "@fontsource/fira-sans/600.css";
import "./index.css";
import { inject } from '@vercel/analytics';

inject();

createRoot(document.getElementById("root")!).render(<App />);

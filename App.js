import { BrowserRouter } from "react-router-dom";
import Main from "./Main";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <Main />
    </BrowserRouter>
  );
}

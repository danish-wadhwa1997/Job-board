import "./App.css";
import { Provider } from "react-redux";
import store from "./redux/store/store";
import AppRoutes from "./routes/routes";

function App() {
  return (
    <Provider store={store}>
      <nav>
        <a href="/">Home</a> | <a href="/favorites">Favorites</a>
      </nav>
      <AppRoutes />
    </Provider>
  );
}

export default App;

import "./App.css";
import User, { Countries } from "./components/Person";
import { UserProvider } from "./contexts/UserContext";

function App() {
  return (
    <UserProvider>
      <User
        name={"chandu"}
        age={23}
        isMarried={false}
        Country={Countries.India}
      />
    </UserProvider>
  );
}

export default App;

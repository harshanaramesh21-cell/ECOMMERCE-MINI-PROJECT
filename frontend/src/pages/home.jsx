import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to Harshana E-Commerce 🛍️</h1>
      <p style={styles.subtitle}>
        Shop smart. Shop fast. Shop easy.
      </p>

      <div style={styles.buttonContainer}>
        <Link to="/login">
          <button style={styles.loginBtn}>Login</button>
        </Link>

        <Link to="/register">
          <button style={styles.registerBtn}>Register</button>
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "120px",
    fontFamily: "Arial"
  },
  title: {
    fontSize: "40px",
    marginBottom: "10px"
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "40px",
    color: "gray"
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px"
  },
  loginBtn: {
    padding: "10px 25px",
    fontSize: "16px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    cursor: "pointer"
  },
  registerBtn: {
    padding: "10px 25px",
    fontSize: "16px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default Home;
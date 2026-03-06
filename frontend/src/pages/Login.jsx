import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const handleLogin = async (e) => {

    e.preventDefault()

    const formData = new FormData()
    formData.append("username", email)
    formData.append("password", password)

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/auth/login",
        {
          method: "POST",
          body: formData
        }
      )

      const data = await response.json()

      if (!response.ok) {
        alert(data.detail || "Login failed")
        return
      }

      // save login info
      localStorage.setItem("token", data.access_token)
      localStorage.setItem("role", data.role)

      alert("Login successful")

      // redirect
      navigate("/products")

    } catch (error) {

      console.log(error)
      alert("Server error")

    }

  }

  return (

    <div>

      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          Login
        </button>

      </form>

    </div>

  )

}

export default Login
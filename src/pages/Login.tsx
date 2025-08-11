import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useNavigate } from "react-router-dom"
import logo from "../ui/assets/cka-logo.png"
// import { ipcRenderer } from "electron"
// const { signup, login } = window.electron;


export default function Login() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("user") // Default role
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleAuth = async () => {
    setLoading(true)
    setError("")    

    try {
      const payload = { email, password, role }

      const response = isLogin ?  await window.electron.login(email,password) : await window.electron.signup(email,password,role)

      if (response.success) {
        navigate("/dashboard")
      } else {
        setError(response.message || "Something went wrong.")
      }
    } catch (err: any) {
      console.error(err)
      setError(err.message || "Unexpected error.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col space-y-5 items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-center">Welcome to CKA</h1>
        <img className="mx-auto w-52 mb-4" src={logo} alt="CKA Logo" />

        <Input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-3"
        />

        <Input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-3"
        />

        {!isLogin && (
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="mb-3 w-full border rounded px-3 py-2 text-sm"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        )}

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <Button
          onClick={handleAuth}
          className="w-full"
          disabled={loading || !email || !password}
        >
          {loading ? "Please wait..." : isLogin ? "Login" : "Sign Up"}
        </Button>

        <p className="mt-4 text-center text-sm">
          {isLogin ? "No account?" : "Already have an account?"}{" "}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-500 cursor-pointer"
          >
            {isLogin ? "Sign up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  )
}

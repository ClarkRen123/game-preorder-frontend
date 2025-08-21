import { useState } from "react";
import { login } from "@/lib/auth";
import { useNavigate, Link } from "react-router-dom";

export default function LoginPage() {
    const nav = useNavigate();
    const [email, setEmail] = useState("");
    const [pw, setPw] = useState("");

    return (
        <div className="mx-auto" style={{maxWidth: 420}}>
            <h3 className="mb-3">Login</h3>
            <div className="mb-3">
                <label className="form-label">Email</label>
                <input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} />
            </div>
            <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" value={pw} onChange={e=>setPw(e.target.value)} />
            </div>
            <button className="btn btn-primary" onClick={async ()=>{
                await login(email, pw);
                nav("/");
            }}>Sign in</button>
            <p className="mt-3 text-muted">No account? <Link to="/register">Register</Link></p>
        </div>
    );
}

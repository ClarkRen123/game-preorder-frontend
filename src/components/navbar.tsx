import { Link, NavLink, useNavigate } from "react-router-dom";
import { getUser, isAuthed, logout } from "@/lib/auth";

export default function Navbar() {
    const nav = useNavigate();
    const user = getUser();

    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom">
            <div className="container">
                <Link className="navbar-brand" to="/">Game Pre‑Orders</Link>
                <div className="collapse navbar-collapse show">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item"><NavLink className="nav-link" to="/">Browse</NavLink></li>
                        <li className="nav-item"><NavLink className="nav-link" to="/preorders">My Pre‑orders</NavLink></li>
                    </ul>
                    <div className="d-flex">
                        {isAuthed() ? (
                            <>
                                <span className="me-3 text-muted">{user?.email}</span>
                                <button className="btn btn-outline-secondary btn-sm" onClick={()=>{ logout(); nav("/"); }}>
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link className="btn btn-outline-primary btn-sm me-2" to="/login">Login</Link>
                                <Link className="btn btn-primary btn-sm" to="/register">Register</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

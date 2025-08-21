import { useEffect, useState } from "react";

export default function Countdown({ releaseAtUtc }: { releaseAtUtc: string }) {
    const [now, setNow] = useState(()=>new Date());
    useEffect(()=>{
        const t = setInterval(()=>setNow(new Date()), 1000);
        return ()=>clearInterval(t);
    },[]);
    const diff = new Date(releaseAtUtc).getTime() - now.getTime();
    if (diff <= 0) return <span className="badge bg-success">Released</span>;
    const s = Math.floor(diff/1000);
    const d = Math.floor(s/86400);
    const h = Math.floor((s%86400)/3600);
    const m = Math.floor((s%3600)/60);
    const sec = s%60;
    return <span className="badge bg-info text-dark">{d}d {h}h {m}m {sec}s</span>;
}

export default function EmptyState({ title, subtitle }: { title: string; subtitle?: string }) {
    return (
        <div className="text-center text-muted py-5">
            <h5 className="mb-2">{title}</h5>
            {subtitle && <p>{subtitle}</p>}
        </div>
    );
}

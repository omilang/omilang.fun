export default function CodeWindowDots({ className = "" }: { className?: string }) {
    return (
        <div aria-hidden="true" className={`mb-6 mt-3 flex shrink-0 gap-3 px-6 pt-4 ${className}`}>
            <span className="size-5 rounded-full bg-red-400" />
            <span className="size-5 rounded-full bg-yellow-400" />
            <span className="size-5 rounded-full bg-green-400" />
        </div>
    );
}

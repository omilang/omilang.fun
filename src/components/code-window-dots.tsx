export default function CodeWindowDots({ className = "" }: { className?: string }) {
    return (
        <div
            aria-hidden="true"
            className={`my-3 mb-1.5 flex shrink-0 gap-1.5 px-2 *:size-2 *:rounded-full sm:gap-2 sm:px-3 sm:*:size-3 lg:mb-6 lg:gap-3 lg:px-6 lg:pt-4 lg:*:size-5 ${className}`}
        >
            <span className="bg-red-400" />
            <span className="bg-yellow-400" />
            <span className="bg-green-400" />
        </div>
    );
}

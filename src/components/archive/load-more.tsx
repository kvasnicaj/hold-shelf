import { useEffect, useRef } from "react";
import { Button } from "#/components/ui/button";

type Props = { loading: boolean; failed: boolean; load: () => void };
export function LoadMore({ loading, failed, load }: Props) {
	const ref = useRef<HTMLButtonElement>(null);
	useEffect(() => {
		if (!ref.current || loading || failed || !window.IntersectionObserver)
			return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					observer.disconnect();
					load();
				}
			},
			{ rootMargin: "300px" },
		);
		observer.observe(ref.current);
		return () => observer.disconnect();
	}, [loading, failed, load]);
	return (
		<Button
			className="w-full"
			ref={ref}
			disabled={loading}
			variant="outline"
			onClick={load}
		>
			{failed ? "Try again" : loading ? "Loading…" : "Load more"}
		</Button>
	);
}

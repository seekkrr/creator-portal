import { ExternalLink } from "lucide-react";
import type { AudienceShare, CreatorYouTube, DeliverableYouTube } from "@services/business.types";
import { formatCount, formatDateTime, formatPercent, relativeTime } from "../utils";
import { VerifiedTick } from "./bits";

const VIDEO_METRICS: { key: "views" | "likes" | "comments" | "shares"; label: string }[] = [
    { key: "views", label: "Views" },
    { key: "likes", label: "Likes" },
    { key: "comments", label: "Comments" },
    { key: "shares", label: "Shares" },
];

/** The channel's page: by handle when there is one, else by channel id. */
function channelUrl(handle: string | null, channelId: string | null | undefined): string | null {
    if (handle) return `https://youtube.com/@${encodeURIComponent(handle)}`;
    if (channelId) return `https://youtube.com/channel/${encodeURIComponent(channelId)}`;
    return null;
}

function AudienceBars({ title, rows }: { title: string; rows: AudienceShare[] }) {
    if (rows.length === 0) return null;
    return (
        <div className="space-y-1.5">
            <p className="text-xs text-neutral-500">{title}</p>
            {rows.map((c) => {
                const width = Math.round(Math.min(1, Math.max(0, c.share)) * 100);
                return (
                    <div key={c.name} className="flex items-center gap-2 text-xs">
                        <span className="w-40 text-neutral-700 truncate" title={c.name}>
                            {c.name}
                        </span>
                        <div className="flex-1 h-1.5 rounded-full bg-neutral-100 overflow-hidden">
                            <div className="h-full bg-primary-500 rounded-full" style={{ width: `${width}%` }} />
                        </div>
                        <span className="w-10 text-right tabular-nums text-neutral-500">{formatPercent(c.share)}</span>
                    </div>
                );
            })}
        </div>
    );
}

/**
 * A creator's headline YouTube numbers, read from their connected channel:
 * subscribers, average Short views and engagement, top 3 audience countries
 * and cities. Nothing when YouTube isn't connected (disconnecting deletes
 * YouTube's data, so there are no numbers to show).
 */
export function CreatorYouTubeCard({ youtube }: { youtube: CreatorYouTube | null | undefined }) {
    if (!youtube || youtube.connected === false) return null;
    const handle = youtube.handle?.replace(/^@/, "") || null;
    const url = channelUrl(handle, youtube.channel_id);
    const countries = (youtube.top_countries ?? []).slice(0, 3);
    const cities = (youtube.top_cities ?? []).slice(0, 3);
    const stats = [
        { label: "Subscribers", value: formatCount(youtube.subscribers), hint: undefined },
        { label: "Avg Short views", value: formatCount(youtube.avg_short_views), hint: "Recent Shorts" },
        { label: "Engagement", value: formatPercent(youtube.engagement_rate), hint: "Last 30 days" },
    ];

    return (
        <div className="rounded-2xl border border-neutral-200 p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h3 className="text-sm font-semibold text-neutral-900">YouTube</h3>
                <span className="inline-flex items-center gap-0.5 text-xs text-primary-700">
                    <VerifiedTick className="w-3.5 h-3.5" /> Connected
                </span>
                {url && (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-primary-700 hover:underline">
                        {handle ? `@${handle}` : (youtube.title ?? "Channel")} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                )}
            </div>
            <div className="grid grid-cols-3 gap-2">
                {stats.map((s) => (
                    <div key={s.label} className="rounded-xl bg-neutral-50 border border-neutral-200 p-3 text-center">
                        <p className="text-lg font-bold text-neutral-900 tabular-nums">{s.value}</p>
                        <p className="text-[11px] uppercase tracking-wider text-neutral-500">{s.label}</p>
                        {s.hint && <p className="text-[11px] text-neutral-400">{s.hint}</p>}
                    </div>
                ))}
            </div>
            <AudienceBars title="Top audience countries" rows={countries} />
            <AudienceBars title="Top audience cities" rows={cities} />
            <p className="text-[11px] text-neutral-400">From YouTube{youtube.updated_at ? `, updated ${relativeTime(youtube.updated_at)}` : ""}.</p>
        </div>
    );
}

/**
 * The latest numbers YouTube reports for one video or Short.
 * "grid" for a card, "inline" for a table row.
 */
export function YouTubeNumbers({ yt, variant = "grid" }: { yt: DeliverableYouTube; variant?: "grid" | "inline" }) {
    const lastAt = yt.snapshots?.[yt.snapshots.length - 1]?.at ?? null;
    const note = `From YouTube${lastAt ? ` · ${yt.frozen ? "final numbers" : "updated"} ${formatDateTime(lastAt)}` : ""}`;
    // Shares come only from YouTube Analytics; leave them out when they aren't there.
    const metrics = VIDEO_METRICS.filter((m) => m.key !== "shares" || typeof yt.shares === "number");

    if (variant === "inline") {
        return (
            <div className="mt-2">
                <p className="flex flex-wrap gap-x-2.5 gap-y-0.5 text-xs text-neutral-600">
                    {metrics.map((m) => (
                        <span key={m.key}>
                            <span className="font-semibold text-neutral-900 tabular-nums">{formatCount(yt[m.key])}</span> {m.label.toLowerCase()}
                        </span>
                    ))}
                </p>
                <p className="text-[11px] text-neutral-400 mt-0.5">{note}</p>
            </div>
        );
    }

    return (
        <div className="mt-2">
            <dl className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                {metrics.map((m) => (
                    <div key={m.key} className="rounded-lg bg-neutral-50 border border-neutral-200 px-2 py-1">
                        <dt className="text-[10px] uppercase tracking-wider text-neutral-500">{m.label}</dt>
                        <dd className="text-sm font-semibold text-neutral-900 tabular-nums">{formatCount(yt[m.key])}</dd>
                    </div>
                ))}
            </dl>
            <p className="text-[11px] text-neutral-400 mt-1">{note}</p>
        </div>
    );
}

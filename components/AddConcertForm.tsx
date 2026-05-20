"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, DollarSign, Music, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { geocodeAndUpdateConcert } from "@/lib/geocode-client";
import { COST_FIELDS } from "@/lib/concert-metrics";
import type { ConcertStatus } from "@/lib/types";
import AppCard from "@/components/ui/AppCard";
import FeedbackAlert from "@/components/ui/FeedbackAlert";
import { friendlyError } from "@/lib/error-messages";
import { ui } from "@/lib/ui-classes";

const emptyCosts = {
  ticket_cost: "0",
  ticket_fees: "0",
  parking_cost: "0",
  food_drink_cost: "0",
  merchandise_cost: "0",
  lodging_cost: "0",
  travel_cost: "0",
  other_cost: "0",
};

function SectionHeader({ icon: Icon, title }: { icon: typeof Music; title: string }) {
  return (
    <div className="flex items-center gap-2 pb-2 border-b border-base-300/60 mb-4">
      <Icon className="size-5 text-primary" aria-hidden />
      <h3 className={ui.sectionTitle}>{title}</h3>
    </div>
  );
}

export default function AddConcertForm({ defaultDate }: { defaultDate?: string }) {
  const router = useRouter();
  const [status, setStatus] = useState<ConcertStatus>("attended");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [funRating, setFunRating] = useState(7);
  const [costs, setCosts] = useState(emptyCosts);
  const [totalKey, setTotalKey] = useState(0);
  const isPlanned = status === "planned";

  const liveTotal = useMemo(() => {
    return Object.values(costs).reduce((sum, v) => sum + (parseFloat(v) || 0), 0);
  }, [costs]);

  useEffect(() => {
    setTotalKey((k) => k + 1);
  }, [liveTotal]);

  const handleCostChange = (key: keyof typeof emptyCosts, value: string) => {
    setCosts((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const form = e.currentTarget;
    const fd = new FormData(form);
    const hoursRaw = fd.get("hours_at_event") as string;
    const hours = isPlanned
      ? parseFloat(hoursRaw) || 1
      : parseFloat(hoursRaw);

    if (!isPlanned && (!hours || hours <= 0)) {
      setError("Please enter how many hours you were at the event (must be greater than 0).");
      setLoading(false);
      return;
    }

    const city = (fd.get("city") as string).trim();
    const state = (fd.get("state") as string).trim();

    const payload = {
      concert_name: (fd.get("concert_name") as string).trim(),
      artist: (fd.get("artist") as string).trim(),
      venue: (fd.get("venue") as string).trim(),
      city,
      state,
      concert_date: fd.get("concert_date") as string,
      distance_from_home: parseFloat(fd.get("distance_from_home") as string) || 0,
      hours_at_event: hours > 0 ? hours : 1,
      ticket_cost: parseFloat(costs.ticket_cost) || 0,
      ticket_fees: parseFloat(costs.ticket_fees) || 0,
      parking_cost: parseFloat(costs.parking_cost) || 0,
      food_drink_cost: parseFloat(costs.food_drink_cost) || 0,
      merchandise_cost: parseFloat(costs.merchandise_cost) || 0,
      lodging_cost: parseFloat(costs.lodging_cost) || 0,
      travel_cost: parseFloat(costs.travel_cost) || 0,
      other_cost: parseFloat(costs.other_cost) || 0,
      fun_rating: isPlanned ? null : funRating,
      notes: ((fd.get("notes") as string) || "").trim() || null,
      status,
    };

    try {
      const supabase = createClient();
      const { data, error: insertError } = await supabase
        .from("concerts")
        .insert(payload)
        .select("id")
        .single();

      if (insertError) {
        setError(friendlyError(insertError.message));
        return;
      }

      if (data?.id) {
        await geocodeAndUpdateConcert(supabase, data.id, city, state);
      }

      setSuccess(true);
      form.reset();
      setCosts(emptyCosts);
      setFunRating(7);
      router.refresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(friendlyError(msg));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`${ui.pageSection} pb-24 md:pb-0`}>
      <fieldset disabled={loading} className="space-y-6 disabled:opacity-70">
        {success && (
          <FeedbackAlert
            variant="success"
            message={
              isPlanned
                ? "Planned concert saved! It will show on your calendar and map."
                : "Concert saved! Add another or check your dashboard."
            }
          />
        )}
        {error && (
          <FeedbackAlert variant="error" message={error} onDismiss={() => setError(null)} />
        )}

        <AppCard>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              className={`btn flex-1 gap-2 ${status === "attended" ? "btn-primary" : "btn-outline"}`}
              onClick={() => setStatus("attended")}
            >
              <Music className="size-4" aria-hidden />
              I went to this show
            </button>
            <button
              type="button"
              className={`btn flex-1 gap-2 ${status === "planned" ? "btn-primary" : "btn-outline"}`}
              onClick={() => setStatus("planned")}
            >
              <Calendar className="size-4" aria-hidden />
              I&apos;m planning to go
            </button>
          </div>
        </AppCard>

        <AppCard>
          <SectionHeader icon={Music} title="Concert details" />
          <p className={`${ui.caption} -mt-2 mb-4`}>
            {isPlanned
              ? "Tell us about the show you are planning to see."
              : "Tell us about the show and where it happened."}
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <FormField label="Concert name" name="concert_name" required />
            <FormField label="Artist or band" name="artist" required />
            <FormField label="Venue" name="venue" required />
            <FormField label="City" name="city" required />
            <FormField label="State" name="state" required />
            <FormField
              label="Concert date"
              name="concert_date"
              type="date"
              required
              defaultValue={defaultDate}
            />
            <FormField
              label="Distance from home (miles)"
              name="distance_from_home"
              type="number"
              step="0.1"
              min="0"
              defaultValue="0"
            />
            <FormField
              label="Hours at the event"
              name="hours_at_event"
              type="number"
              step="0.5"
              min="0.5"
              required={!isPlanned}
              defaultValue={isPlanned ? "1" : undefined}
              helper={
                isPlanned
                  ? "Optional estimate for cost per hour later."
                  : "Used to calculate cost per hour."
              }
            />
          </div>
          <label className="form-control w-full mt-4">
            <span className="label-text font-medium">Notes</span>
            <textarea
              name="notes"
              className="textarea textarea-bordered h-24"
              placeholder="Optional memories or plans..."
            />
          </label>
        </AppCard>

        <AppCard>
          <SectionHeader icon={DollarSign} title="Costs" />
          <p className={`${ui.caption} -mt-2 mb-4`}>
            {isPlanned
              ? "Optional: enter an estimated budget for this trip."
              : "Enter what you spent. Leave blank fields as zero."}
          </p>
          <div className="stat bg-primary/10 rounded-xl border border-primary/20 mb-4 place-items-center py-4">
            <div className="stat-title text-primary font-medium">
              {isPlanned ? "Estimated total" : "Total concert cost"}
            </div>
            <span
              key={totalKey}
              className="stat-value text-primary text-2xl inline-block animate-fade-in-up"
            >
              ${liveTotal.toFixed(2)}
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {COST_FIELDS.map(({ key, label }) => (
              <label key={key} className="form-control">
                <span className="label-text">{label}</span>
                <div className="join w-full">
                  <span className="join-item btn btn-sm no-animation pointer-events-none px-3">
                    $
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="input input-bordered input-sm join-item w-full"
                    value={costs[key]}
                    onChange={(e) => handleCostChange(key, e.target.value)}
                  />
                </div>
              </label>
            ))}
          </div>
        </AppCard>

        {!isPlanned && (
          <AppCard>
            <SectionHeader icon={Sparkles} title="Fun rating" />
            <p className={`${ui.caption} -mt-2 mb-2`}>How much did you enjoy the show?</p>
            <div className="rating rating-md rating-half gap-0.5 mb-2 pointer-events-none" aria-hidden>
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`mask mask-star-2 ${i < funRating ? "bg-primary" : "bg-base-300"}`}
                />
              ))}
            </div>
            <div>
              <div className="flex justify-between text-sm font-medium">
                <span>1 — Terrible Time</span>
                <span className="text-primary text-xl font-bold">{funRating}</span>
                <span>10 — Best Time Ever</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                step={1}
                value={funRating}
                onChange={(e) => setFunRating(Number(e.target.value))}
                className="range range-primary mt-3 w-full"
                aria-label="Fun rating from 1 to 10"
              />
            </div>
          </AppCard>
        )}
      </fieldset>

      <div className="fixed bottom-0 left-0 right-0 z-20 md:static md:mt-2 p-4 md:p-0 bg-base-100/95 md:bg-transparent border-t md:border-0 border-base-300 backdrop-blur md:backdrop-blur-none pb-safe">
        <button
          type="submit"
          className="btn btn-primary btn-lg w-full md:w-auto gap-2 transition active:scale-[0.98] hover:brightness-110"
          disabled={loading}
        >
          {loading && <span className="loading loading-spinner" />}
          {loading ? "Saving…" : isPlanned ? "Save planned concert" : "Save concert"}
        </button>
      </div>
    </form>
  );
}

function FormField({
  label,
  name,
  type = "text",
  required,
  helper,
  defaultValue,
  ...rest
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  helper?: string;
  defaultValue?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="form-control">
      <span className="label-text font-medium">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        className="input input-bordered"
        {...rest}
      />
      {helper && <span className="label-text-alt text-base-content/60">{helper}</span>}
    </label>
  );
}

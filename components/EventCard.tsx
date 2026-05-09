"use client";

import Link from "next/link";
import Image from "next/image";
import posthog from "posthog-js";

interface EventCardProps {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}


function EventCard({ title, image, slug, location, date, time }: EventCardProps) {
  return (
    <Link
      href={`/event/${slug}`}
      id="event-card"
      onClick={() => posthog.capture("event_card_clicked", { title, slug, location, date })}
    >
      <Image
        src={image}
        alt={title}
        width={410}
        height={300}
        className="rounded-lg object-cover poster"
        style={{ width: "100%", height: "auto" }}
      />

      <div className="flex flex-row gap-2">
        <Image src="/icons/pin.svg" alt="Location icon" width={16} height={18} style={{ width: 14, height: "auto" }} />
        <p>{location}</p>
      </div>

      <div className="datetime">
        <div>
          <Image src="/icons/calendar.svg" alt="date" width={18} height={18} style={{ width: 14, height: "auto" }} />
          <p>{date}</p>
        </div>
        <div>
          <Image src="/icons/clock.svg" alt="time" width={16} height={16} style={{ width: 14, height: "auto" }} />
          <p>{time}</p>
        </div>

      </div>
    </Link>
  )
}

export default EventCard

import EventCard from "@/components/EventCard"
import ExploreButton from "@/components/ExploreButton"
import { env } from "@/configs/env.config"
import { IEvent } from "@/database";

async function Home() {

  const response = await fetch(`${env.baseUrl}/api/events`, {
    cache: 'no-store'
  });
  const { events } = await response.json();

  return (
    <section>
      <h1 className="text-center">The Hub for Every Developer <br /> 
        <span className="text-4xl">Event You can&apos;t Miss</span>
      </h1>
      <p className="text-center mt-5">Hackathons, Meetups, and Conferences. All in one place.</p>

      <ExploreButton />

      <div className="mt-20 space-y-7">
        <h3 className="text-2xl font-bold text-center">Featured Events</h3>

        <ul className="events">
          {events && events.length  && events.map((event: IEvent) => (
            <li key={event.slug}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>

    </section>
  )
}

export default Home
import EventCard from "@/components/EventCard"
import ExploreButton from "@/components/ExploreButton"
import  { events }  from "@/lib/constants"

function Home() {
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
          {events.map((event, index) => (
            <li key={index}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>

    </section>
  )
}

export default Home
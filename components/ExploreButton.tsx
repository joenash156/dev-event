"use client"

import Image from "next/image"
import posthog from "posthog-js"

function ExploreButton() {
  return (
    <button
      type="button"
      id="explore-btn"
      className="mt-7 mx-auto backdrop-blur-lg glass rounded-full"
      onClick={() => posthog.capture("explore_events_clicked")}
    >
      <a href="#events">
        <span>Explore Events</span>
        <Image
          src="/icons/arrow-down.svg"
          alt="Arrow pointing down"
          width={25}
          height={24}
          style={{ width: 24, height: "auto" }}
          // className="ml-2 inline-block"
        />
      </a>
    </button>
  )
}

export default ExploreButton

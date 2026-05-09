"use client"

import Image from "next/image"

function ExploreButton() {
  return (
    <button
      type="button"
      id="explore-btn"
      className="mt-7 mx-auto backdrop-blur-lg glass rounded-full"
    >
      <a href="#events">
        <span>Explore Events</span>
        <Image
          src="/icons/arrow-down.svg"
          alt="Arrow pointing down"
          width={24}
          height={24}
          // className="ml-2 inline-block"
        />
      </a>
    </button>
  )
}

export default ExploreButton
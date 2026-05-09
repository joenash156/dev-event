import Link from 'next/link'
import Image from 'next/image'

function NavBar() {
  return (
    <header>
      <nav>
        <Link href={"/"} className="flex items-center">
          <Image src={"/icons/logo.png"} alt="logo" width={24} height={24} />
          <span className="ml-2 font-bold">DevEvent</span>
        </Link>

        <ul>
          <li><Link href={"/"}>Home</Link></li>
          <li><Link href={"/events"}>Events</Link></li>
          <li><Link href={"/create-event"}>Create Event</Link></li>
        </ul>
      </nav>
    </header>
  )
}

export default NavBar
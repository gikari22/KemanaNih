export default function Navbar() {
  return (
    <nav className="
            fixed
            top-0
            left-0
            right-0
            z-50
            flex
            items-center
            justify-between
            px-8
            py-5">
      <h2 className="text-2xl font-bold">
        KemanaNih
      </h2>

      <div className="flex gap-4">
        <button className="px-4 py-2">
          Login
        </button>

        <button className="px-4 py-2 rounded-lg bg-black text-white">
          Sign Up
        </button>
      </div>
    </nav>
  );
}
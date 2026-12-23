const MiddleNav = () => {
  return (
    <ul className="flex font-medium items-center gap-4 text-heading">
      <li>
        <a href="/browse">Home</a>
      </li>
      <li>
        <a
          className="hover:text-movie-accent duration-300 transition-all"
          href="#movies"
        >
          Movies
        </a>
      </li>
      <li className="hover:text-tv-accent duration-300 transition-all">
        <a href="#tv-shows">TV Shows</a>
      </li>
    </ul>
  );
};

export default MiddleNav;

import "./shows.css";

/** A navbar that allows users to choose between a list of shows */
export default function ShowSelection({
  shows,
  selectedShow,
  setSelectedShow,
}) {
  return (
    <nav className="shows">
      {shows.map((show) => (
        // if the show is a selected show, add selected to the class names
        // if it is not, insert nothing else to the class name
        <a
          className={"show" + (show === selectedShow ? " selected" : "")}
          key={show.name}
          // upon click, setSelectedShow to show
          onClick={() => setSelectedShow(show)}
        >
          {show.name}
        </a>
      ))}
    </nav>
  );
}

/**
 * React TV is an web streaming platform that allows users to browse
 * through the episodes of a variety of different shows.
 */
import { useState } from "react";
import { tvShows } from "./shows/data.js";
import ShowDetails from "./shows/ShowDetails";
import ShowSelection from "./shows/ShowSelection";

export default function App() {
  // grab arrays from tvShows array in data.js
  const [shows] = useState(tvShows);
  // keep selected show in a state variable
  const [selectedShow, setSelectedShow] = useState();

  return (
    <>
      <header>
        <p>React TV</p>
        <ShowSelection
          shows={shows}
          selectedShow={selectedShow}
          setSelectedShow={setSelectedShow}
        ></ShowSelection>
      </header>
      <main>
        <ShowDetails key={selectedShow?.name} show={selectedShow}></ShowDetails>
      </main>
    </>
  );
}

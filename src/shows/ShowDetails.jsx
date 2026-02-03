import { useState } from "react";

import EpisodeList from "../episodes/EpisodeList";
import EpisodeDetails from "../episodes/EpisodeDetails";

import "./shows.css";
/** Allows users to browse through the episodes of the given show */
// take input prop destructure

export default function ShowDetails({ show }) {
  const [selectedEpisode, setSelectedEpisode] = useState();

  if (!show) {
    return <p>No selected show! Please select a show to continue.</p>;
  }
  return (
    <div className="show-details">
      <EpisodeList
        name={show.name}
        episodes={show.episodes}
        selectedEpisode={selectedEpisode}
        setSelectedEpisode={setSelectedEpisode}
      ></EpisodeList>
      <EpisodeDetails episode={selectedEpisode}></EpisodeDetails>
    </div>
  );
}

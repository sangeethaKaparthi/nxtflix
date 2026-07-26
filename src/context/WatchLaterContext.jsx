import { createContext, useContext, useState } from "react";

const WatchLaterContext = createContext();

export const WatchLaterProvider = ({ children }) => {

  const [watchLater, setWatchLater] = useState([]);

  const toggleWatchLater = (movie) => {

    const exists = watchLater.some(
      item => item.id === movie.id
    );

    if (exists) {

      setWatchLater(
        watchLater.filter(
          item => item.id !== movie.id
        )
      );

    } else {

      setWatchLater([
        ...watchLater,
        movie,
      ]);

    }
  };

  const isInWatchLater = (id) => {

    return watchLater.some(
      movie => movie.id === id
    );

  };

  return (
    <WatchLaterContext.Provider
      value={{
        watchLater,
        toggleWatchLater,
        isInWatchLater,
      }}
    >
      {children}
    </WatchLaterContext.Provider>
  );
};

export const useWatchLater = () =>
  useContext(WatchLaterContext);
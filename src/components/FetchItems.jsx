import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { itemsActions } from "../store/itemSlice";

const FetchItems = () => {
  const fetchStatus = useSelector((store) => store.fetchStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchStatus.fetchDone) return;

    const controller = new AbortController();

    fetch("http://localhost:8080/items", {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then(({ items }) => {
        dispatch(itemsActions.addInitialItems(items));
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.log("Error fetching items:", error);
        }
      });

    return () => {
      controller.abort();
    };
  }, [fetchStatus.fetchDone, dispatch]);

  return (
    <div>
      Fetch Done: {String(fetchStatus.fetchDone)}
      <br />
      Currently Fetching: {String(fetchStatus.currentlyFetching)}
    </div>
  );
};

export default FetchItems;
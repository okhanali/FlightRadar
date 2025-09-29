import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getDetails } from "../../redux/actions/İndex";
import Loader from "../loader/İndex";
import Error from "../error/İndex";
import Gallery from "./gallery";
import AirPort from "./airport";
import Time from "./time";
import AirCraft from "./aircraft";
import Head from "./head";

const Modal = () => {
  const { flightId, isLoading, error, info } = useSelector(
    (store) => store.detail
  );
  const dispatch = useDispatch();

  useEffect(() => {
    if (!flightId) return;
    dispatch(getDetails(flightId));
  }, [flightId]);

  return (
    flightId && (
      <div className="detail-modal">
        <div className="modal-inner">
          <Head info={info} />

          {isLoading ? (
            <Loader />
          ) : error ? (
            <Error message={error} />
          ) : (
            info && (
              <div className="info-wrapper">
                <div className="info-box">
                  <div>
                    <Gallery images={info.aircraft.images} />
                    <AirPort airportData={info.airport} />
                    <Time timeData={info.time} />
                  </div>

                  <AirCraft aircraftData={info.aircraft} />
                </div>
              </div>
            )
          )}
        </div>
      </div>
    )
  );
};

export default Modal;

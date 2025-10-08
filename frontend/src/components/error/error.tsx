import { useDispatch, useSelector } from "react-redux";
import { clearError, selectErrorMessage } from "../../store/slices/error-slice";
import { toast } from "react-toastify";
import { useEffect } from "react";

const Error = () => {
  const errorMessage = useSelector(selectErrorMessage);
  const dispatch = useDispatch();

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      setTimeout(() => {
        dispatch(clearError());
      }, 100);
    }
  }, [errorMessage, dispatch]);

  return null;
};

export default Error;

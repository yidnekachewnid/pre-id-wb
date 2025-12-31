import axios from "axios";

export const GET_PRINCIPLES_LIST = "GET_PRINCIPLES_LIST";

// export const ADD_ABOUT = "ADD_ABOUT";
// export const DELETE_ABOUT = "DELETE_ABOUT";
// export const UPDATE_ABOUT = "UPDATE_ABOUT";

const headers = {
  Accept: "application/json",
  "Content-Type": "application/json",
  "X-Requested-With": "nid-website",
};

export const getPrinciplesList = () => async (dispatch) => {
  try {
    const response = await axios.get(
      process.env.REACT_APP_BASE_URL + `/Principles/NidPrinciplesDetail`,
      {
        headers: headers,
        timeout: 5000,
      }
    );

    if (response && response.data) {
      dispatch({
        type: GET_PRINCIPLES_LIST,
        payload: response.data,
      });
      sessionStorage.setItem("principlesList", JSON.stringify(response.data));
    } else {
      const cachedPrinciplesList = sessionStorage.getItem("principlesList");
      if (cachedPrinciplesList) {
        dispatch({
          type: GET_PRINCIPLES_LIST,
          payload: JSON.parse(cachedPrinciplesList),
        });
      }
    }
  } catch (err) {
    const cachedPrinciplesList = sessionStorage.getItem("principlesList");
    if (cachedPrinciplesList) {
      dispatch({
        type: GET_PRINCIPLES_LIST,
        payload: JSON.parse(cachedPrinciplesList),
      });
    }
  }
};
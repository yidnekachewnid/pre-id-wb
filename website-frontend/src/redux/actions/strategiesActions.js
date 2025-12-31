import axios from "axios";


export const GET_STRATEGIES_LIST = "GET_STRATEGIES_LIST";


const headers = {
 
  "Accept": "application/json",
  "Content-Type": "application/json",
  "X-Requested-With": "nid-website",
 
}

export const  getStrategiesList = () => async (dispatch) => {

  
  try {
   
    const response = await axios.get(
      process.env.REACT_APP_BASE_URL+`/Strategies/Strategiesdetail`,
      {
        headers: headers,
        timeout: 5000,
      }
    );
  
    if (response && response.data) {
      dispatch({
        type: GET_STRATEGIES_LIST,
        payload: response.data,
      });
      sessionStorage.setItem("strategiesList", JSON.stringify(response.data));
    } else {
      const cachedStrategiesList = sessionStorage.getItem("strategiesList");
      if (cachedStrategiesList) {
        dispatch({
          type: GET_STRATEGIES_LIST,
          payload: JSON.parse(cachedStrategiesList),
        });
      }
    }
  } catch (err) {
    const cachedStrategiesList = sessionStorage.getItem("strategiesList");
    if (cachedStrategiesList) {
      dispatch({
        type: GET_STRATEGIES_LIST,
        payload: JSON.parse(cachedStrategiesList),
      });
    }
  }
  };
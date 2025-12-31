import axios from "axios";

export const GET_NEWS_LIST = "GET_NEWS_LIST";
export const GET_TOP_NEWS = "GET_TOP_NEWS";
export const GET_TEST_LIST = "GET_TEST_LIST";
export const GET_FAQ_LIST = "GET_FAQ_LIST";
export const GET_NEWS_LIST_PAGINATED = "GET_NEWS_LIST_PAGINATED";
// export const ADD_ABOUT = "ADD_ABOUT";
// export const DELETE_ABOUT = "DELETE_ABOUT";
// export const UPDATE_ABOUT = "UPDATE_ABOUT";

const headers = {
  Accept: "application/json",
  "Content-Type": "application/json",
  "X-Requested-With": "nid-website",
};

export const getNewsListPaginated = (page, amount, filter, query = "") => async (dispatch) => {
  try {

    const NewsSectionByPagination = (page = 1, pageSize = 10, type = "", query = "") => {
      const typeFormat = (str) => {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
      }
      return `/News/NewsSection?page=${page}&page_size=${pageSize}&type=${typeFormat(type)}${query}`
    }

    const response = await axios.get(

      process.env.REACT_APP_BASE_URL + NewsSectionByPagination(page, amount, filter, query),
      {
        headers: headers,
      }
    );

    if (response && response.data) {
      dispatch({
        type: GET_NEWS_LIST_PAGINATED,
        payload: response.data,
      });
      sessionStorage.setItem("newsListPaginated", JSON.stringify(response.data));
    } else {
      const cachedNewsListPaginated = sessionStorage.getItem("newsListPaginated");
      if (cachedNewsListPaginated) {
        dispatch({
          type: GET_NEWS_LIST_PAGINATED,
          payload: JSON.parse(cachedNewsListPaginated),
        });
      }
    }

  } catch (err) {

    const cachedNewsListPaginated = sessionStorage.getItem("newsListPaginated");
    if (cachedNewsListPaginated) {
      dispatch({
        type: GET_NEWS_LIST_PAGINATED,
        payload: JSON.parse(cachedNewsListPaginated),
      });
    }
  }
};



export const getTopNewsList = () => async (dispatch) => {
  try {
    const response = await axios
      .get(
        process.env.REACT_APP_BASE_URL + `/News/TrendingNews`,
        {
          headers: headers,
          timeout: 10000,
        }
      );

    if (response && response.data) {
      dispatch({
        type: GET_TOP_NEWS,
        payload: response.data,
      });
      sessionStorage.setItem("topNewsList", JSON.stringify(response.data));
    } else {
      const cachedTopNewsList = sessionStorage.getItem("topNewsList");
      if (cachedTopNewsList) {
        dispatch({
          type: GET_TOP_NEWS,
          payload: JSON.parse(cachedTopNewsList),
        });
      }
    }
  } catch (err) {
    const cachedTopNewsList = sessionStorage.getItem("topNewsList");
    if (cachedTopNewsList) {
      dispatch({
        type: GET_TOP_NEWS,
        payload: JSON.parse(cachedTopNewsList),
      });
    }
  }
};

export const getNewsList = () => async (dispatch) => {
  try {

    const response = await axios.get(

      process.env.REACT_APP_BASE_URL + `/News/NewsSection`,
      {
        headers: headers,
      }
    );

    if (response && response.data) {
      dispatch({
        type: GET_NEWS_LIST,
        payload: response.data,
      });
      sessionStorage.setItem("newsList", JSON.stringify(response.data));
    } else {
      const cachedNewsList = sessionStorage.getItem("newsList");
      if (cachedNewsList) {
        dispatch({
          type: GET_NEWS_LIST,
          payload: JSON.parse(cachedNewsList),
        });
      }
    }
  } catch (err) {
    const cachedNewsList = sessionStorage.getItem("newsList");
    if (cachedNewsList) {
      dispatch({
        type: GET_NEWS_LIST,
        payload: JSON.parse(cachedNewsList),
      });
    }
  }
};

export const getTestList = () => async (dispatch) => {
  // const cachedList = sessionStorage.getItem("testList");
  // if (cachedList) {
  //   dispatch({
  //     type: GET_TEST_LIST,
  //     payload: JSON.parse(cachedList),
  //   });
  // } else {
  try {
    const response = await axios.get(
      process.env.REACT_APP_BASE_URL + `/Home/Testimonials`,
      {
        headers: headers,
      }
    );

    if (response && response.data) {
      dispatch({
        type: GET_TEST_LIST,
        payload: response.data,
      });
      sessionStorage.setItem("testList", JSON.stringify(response.data));

    } else {
      const cachedTestList = sessionStorage.getItem("testList");
      if (cachedTestList) {
        dispatch({
          type: GET_TEST_LIST,
          payload: JSON.parse(cachedTestList),
        });
      }
    }
  } catch (err) {
    const cachedTestList = sessionStorage.getItem("testList");
    if (cachedTestList) {
      dispatch({
        type: GET_TEST_LIST,
        payload: JSON.parse(cachedTestList),
      });
    }
  }


};
export const getFaqList = () => async (dispatch) => {
  // const cachedList = sessionStorage.getItem("faqList");
  // if (cachedList) {
  //   dispatch({
  //     type: GET_FAQ_LIST,
  //     payload: JSON.parse(cachedList),
  //   });
  // } else {
  try {
    const response = await axios.get(

      process.env.REACT_APP_BASE_URL + `/Faq/`,
      {
        headers: headers,
      }
    );

    if (response && response.data) {
      dispatch({
        type: GET_FAQ_LIST,
        payload: response.data,
      });
      sessionStorage.setItem("faqList", JSON.stringify(response.data));
    } else {
      const cachedFaqList = sessionStorage.getItem("faqList");
      if (cachedFaqList) {
        dispatch({
          type: GET_FAQ_LIST,
          payload: JSON.parse(cachedFaqList),
        });
      }
    }
  } catch (err) {
    const cachedFaqList = sessionStorage.getItem("faqList");
    if (cachedFaqList) {
      dispatch({
        type: GET_FAQ_LIST,
        payload: JSON.parse(cachedFaqList),
      });
    }
  }
};
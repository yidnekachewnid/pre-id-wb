import { GET_NEWS_LIST, GET_TEST_LIST, GET_FAQ_LIST, GET_TOP_NEWS, GET_NEWS_LIST_PAGINATED } from "../actions";

const initialState = {
   newsList: [],
   newsListPaginated: [],
   testList: [],
   faqList: [],
   topNews: []
}

const newsReducer = (state = initialState, action) => {


   switch (action.type) {

      case GET_NEWS_LIST:
         return {
            ...state,
            newsList: action.payload
         };
      case GET_TOP_NEWS:
         return {
            ...state,
            topNews: action.payload
         };


      case GET_TEST_LIST:
         return {
            ...state,
            testList: action.payload
         };

      case GET_NEWS_LIST_PAGINATED:
         return {
            ...state,
            newsListPaginated: action.payload
         };


      case GET_FAQ_LIST:
         return {
            ...state,
            faqList: action.payload
         };

      default:
         return state;
   }
};
export default newsReducer;
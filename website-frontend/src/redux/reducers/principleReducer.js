import { GET_PRINCIPLES_LIST } from "../actions/principlesActions";

 const initialState = {
    principlesList: []
 }

 const principlesReducer = (state = initialState, action) => {
   
    
    switch(action.type){
    
        case GET_PRINCIPLES_LIST:  
        return{
            ...state,
           principlesList: action.payload
          };
          default: 
            return state;
    }
 };
 export default principlesReducer;
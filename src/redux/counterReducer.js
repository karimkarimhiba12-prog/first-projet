
import Types from "../Types"
const initialState = { count:0}

const counterReducer = (state = initialState, action) => {
    switch(action.type){
        case Types.Increment:
            return {count: state.count + 1}

        case Types.Decrement:
            return {count:state.count - 1};
        
        case Types.Increase:
            return {count:state.count + Number(action.payload.value)};
           
        case Types.Descrease:
                return {count:state.count - Number(action.payload.value)};   
     
        case Types.RESET:
            return {count:0};
           
        default:
            return state;
    }
}

export default counterReducer
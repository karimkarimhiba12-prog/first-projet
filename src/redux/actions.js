import Types from "../Types";
// createurs d'action
export function increment(){
    return {type:Types.Increment}
}

export function decrement(){
    return {type:Types.Decrement}
}
export function increase(value){
    return {type:Types.Increase, payload:{value}}
}

export function decrease(value){
    return {type:Types.Decrease, payload:{value}}
}

export function reset(){
    return {type:Types.Reset}
}
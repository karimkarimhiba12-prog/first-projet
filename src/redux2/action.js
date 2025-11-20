import Types from "../Types";

export function addProduct(product) {
  return {type: Types.ADD_PRODUCT,payload: product};
}


export function removeProduct(id) {
  return {type: Types.REMOVE_PRODUCT, payload: { id }};
}

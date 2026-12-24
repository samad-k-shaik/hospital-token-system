const TOKEN="access_token";
export const saveAccessToken=(token:string)=>sessionStorage.setItem(TOKEN,token);
export const getAccessToken=()=>sessionStorage.getItem(TOKEN);
export const clearAccessToken=()=>sessionStorage.removeItem(TOKEN);

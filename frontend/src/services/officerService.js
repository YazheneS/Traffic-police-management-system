import axios from "axios";

const API = "/api/officers";

export const getOfficers = () => axios.get(API);
export const addOfficer = (data) => axios.post(API, data);

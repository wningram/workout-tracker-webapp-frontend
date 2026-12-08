import axios from "axios";


const dev_base_url = import.meta.env.DEV_BASE_URL;
const prod_base_url = import.meta.env.PROD_BASE_URL;
const stage = import.meta.env.MODE;
const base_url = stage === 'development' ? dev_base_url : prod_base_url;

const api = axios.create({
    baseURL: `${base_url}/api/v1`,
});

export default api
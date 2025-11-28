import axiosClient from "./axiosClient";

const dashboardAPI = {
    getStats: () => {
        const url = `/admin/Dashboard/stats`;
        return axiosClient.get(url);
    }
}

export default dashboardAPI;


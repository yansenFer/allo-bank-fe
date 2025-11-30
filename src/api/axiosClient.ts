import axios from 'axios'

const axiosClient = axios.create({
  baseURL: 'https://api.spacexdata.com/v4',
  timeout: 10000,
})

export default axiosClient

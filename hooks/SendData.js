import axios from "axios"

function SendData(params) {
    axios.post(`https://almira-pgzu.onrender.com/create/user`, params)

}

export default SendData
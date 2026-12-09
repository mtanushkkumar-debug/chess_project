import axios from "axios";
const API = axios.create({
    baseURL:
        import.meta.env.VITE_API_URL ||
        "http://127.0.0.1:8000",

    headers: {
        "Content-Type": "application/json"
    }
});
export const create_game = async (game_data) => {
    const response = await API.post(
        "/games/",
        game_data
    );
    return response.data;
};
export const get_game = async (game_id) => {
    const response = await API.get(
        `/games/${game_id}`
    );
    return response.data;
};
export const save_move = async (game_id, move_data) => {
    const response = await API.post(
        `/games/${game_id}/moves`,
        move_data
    );
    return response.data;
};

export const get_moves = async (game_id) => {
    const response = await API.get(
        `/games/${game_id}/moves`
    );
    return response.data;
};
export const finish_game = async (game_id, finish_data) => {
    const response = await API.put(
        `/games/${game_id}/finish`,
        finish_data
    );
    return response.data;
};

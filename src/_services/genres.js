import API from "../_api"

export const getGenres = async () => {
 const { data } = await API.get("/genres")
 return data.data
}

export const createGenre = async (dataGenre) => {
 try {
    const response = await API.post("/genres", dataGenre)
    return response.data
 } catch (error) {
    console.log(error)
    throw error
 }
}
import API from "../_api"

export const getAuthors = async () => {
 const { data } = await API.get("/authors")
 return data.data
}

export const createAuthor = async (dataAuthor) => {
 try {
    const response = await API.post("/authors", dataAuthor)
    return response.data
 } catch (error) {
    console.log(error)
    throw error
 }
}
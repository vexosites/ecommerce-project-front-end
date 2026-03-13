import axios from "axios";

export class HeaderService {
  async getCategories() {
    try {
      const result = await axios.get(process.env.url + "/" + "categories");
      localStorage.setItem("categories", JSON.stringify(result));
      return result;
    } catch (error) {
      console.log(error)
      throw {status: error.status}
    }
  }
}

export default new HeaderService();

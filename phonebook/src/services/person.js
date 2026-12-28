import axios from "axios";
const baseURL = "/api/persons";

const getAllPeople = () => {
  const response = axios.get(baseURL);
  return response.then((response) => response.data);
};

const create = (newPersonObject) => {
  const response = axios.post(baseURL, newPersonObject);
  return response.then((response) => response.data);
};

const deletePerson = (id) => {
  const response = axios.delete(`${baseURL}/${id}`);
  return response.then((response) => response.data);
};

const updatePerson = (person) => {
  const response = axios.put(`${baseURL}/${person.id}`, person);
  return response.then((response) => response.data);
};

export default { getAllPeople, create, deletePerson, updatePerson };

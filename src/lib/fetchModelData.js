import axios from 'axios';

/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 * @returns {Promise}       A Promise that resolves with the parsed JSON data.
 */
async function fetchModel(url) {
  try {
    // We expect the server to be running on localhost:8081 locally
    const response = await axios.get(`http://localhost:8081${url}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching from ${url}`, error);
    throw error;
  }
}

export default fetchModel;

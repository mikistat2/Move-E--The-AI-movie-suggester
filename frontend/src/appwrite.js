import { Client, Databases, ID, Query } from "appwrite";


const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const collectionId = import.meta.env.VITE_APPWRITE_COLLECTION_ID;
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID;


const client = new Client()
    .setEndpoint('https://cloud.appwrite.io/v1') 
    .setProject(projectId); 


const databases = new Databases(client);


export const updateSearchcount = async (searchTerm, movie) => {
    try {
        const result = await databases.listDocuments(
            databaseId,
            collectionId,
            [Query.equal('searchterm', searchTerm)]
        );

        if (result.documents.length > 0) {
            const doc = result.documents[0];
            await databases.updateDocument(databaseId, collectionId, doc.$id, {
                count: doc.count + 1,
            });
        } else {
            await databases.createDocument(databaseId, collectionId, ID.unique(), {
                searchterm: searchTerm,
                count: 1,
                movie_id: movie.id,
                poster_url: `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
            });
        }
    } catch (error) {
        console.log(error);
    }
    console.log(projectId, databaseId, collectionId);
};


export const getTrandingMovies = async () => {
  let result;

  try {
    result = await databases.listDocuments(
      databaseId,
      collectionId,
      [Query.orderDesc('count'), Query.limit(5)]
    );

    console.log("result: ", result);
  } catch (error) {
    console.log("Error fetching trending movies:", error);
  }

  return result.documents; // use optional chaining to avoid crash
};



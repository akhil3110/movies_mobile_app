// track searches
import { Client, Databases, ID, Query } from "react-native-appwrite";

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!

const client = new Client()
    .setEndpoint('https://cloud.appwrite.io/v1')
    .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!)


const database = new Databases(client) 


export const updateSearchCount = async(query: string, movie: Movie) => {
    try {
        const result = await database.listDocuments(DATABASE_ID,COLLECTION_ID,[
            Query.equal("searchTerm",query)
        ])
    
        console.log(result)
        // call appwrite api

        if(result.documents.length > 0){
            const existingMovie = result.documents[0];

            await database.updateDocument(
                DATABASE_ID,
                COLLECTION_ID,
                existingMovie.$id,
                {
                    count: existingMovie.count +1
                }
            )
        } else {
            await database.createDocument(DATABASE_ID,COLLECTION_ID,ID.unique(),{
                searchTerm: query,
                poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                title: movie.title,
                movie_id: movie.id,
                count:1
            })
        }
        //check is document with same search qury exist

        // if document is foind increament search count

        // if no documnet new search teram so create ne w document and init count to  1 
    } catch (error) {
        console.log(error)
        throw error;
    }
}


export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined> => {
    try {
        const result = await database.listDocuments(DATABASE_ID,COLLECTION_ID,[
            Query.limit(5),
            Query.orderDesc("count")
        ])

        return result.documents as unknown as TrendingMovie[]
    } catch (error) {
        console.log(error)
        return undefined
    }
}
import getsongs from "../utils/apiclint.js"
import SongModel from "./songModel.js";

export const songOperations = {
      musicsongs:[],
      /*
         Service will call BackEnd Api using api-client.js
         Convert data into frontend model
      */
      getAllSong : async function (singerName){
         const songs =  await getsongs(singerName); // itunes model
            // console.log('Before Model ', songs);
         // transform itunes data into our model
         const allSongs = songs.map(song=>{
              const mySong = new SongModel(song.trackId,song.trackName,song.artworkUrl100,song.previewUrl, song.artworkUrl100);
              return mySong;
         });
         // console.log('Aftet Model All Songs are ', allSongs);
         this.musicsongs = allSongs;
         // console.log('All Songs ', this.musicsongs);
         return allSongs;
      }
}
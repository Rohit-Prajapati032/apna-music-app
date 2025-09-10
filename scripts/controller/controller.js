import { signOut } from '../auth/signOutAuth.js';
import { songOperations } from '../modle/songservices.js';
import getsongs from '../utils/apiclint.js';

const bindEvents = () => {
  const searchBtn = document.querySelector("#searchButton");
  searchBtn.addEventListener('click', doSearch);
  printSongs();
}
window.addEventListener('load', bindEvents);

const doSearch = (event) => {
  event.preventDefault();
  let searchVal = document.querySelector("#search").value;
  printSongs(searchVal);
}


const printSongs = async (searchVal = "Sonu Nigam") => {
  const div = document.getElementById('root');
  div.innerHTML = '';
    // 1. Bring the data with the help of service
    //const songs = await getSongs(val);
    const  songs = await songOperations.getAllSong(searchVal);
  // const songs = await getsongs(searchVal);
  // console.warn(songs[1]);
  // console.log('songs', songs);
  for (let i = 0; i < songs.length; i++) {
    printSong(songs[i]);
    // console.log(songs[i]);
  }
}

let previousSong;
 const isPlayingSong = (event)=>{
  if(previousSong){
    previousSong.pause();
    previousSong.currentTime = 0;
  }
   previousSong =  event.target;
  // console.log('Is Playing Called...', event);
 }

const printSong = (currentSong) => {
  console.log("current songs", currentSong);
  // songId, songName, songImgUrl, songAudioUrl
  //Dom 
  const songDiv = document.createElement('div');
  songDiv.className = 'card me-2 p-2 songCard';

  const SongImg = document.createElement('img');
  SongImg.className = 'card-img-top songImage';
  SongImg.src = currentSong.songImgUrl;
  songDiv.appendChild(SongImg);
  // console.log(songDiv);

  const cardBody = document.createElement('div');
  cardBody.className = 'card-body';
  songDiv.appendChild(cardBody);

  const h5 = document.createElement('h5');
  h5.className = 'card-title mt-2';
  h5.innerText = currentSong.songName.slice(0, 20);
  cardBody.appendChild(h5);

  const audio = document.createElement('audio');
  audio.className = 'audioControls mt-3';
  audio.controls = true;
  audio.addEventListener('play',isPlayingSong);
  audio.src = currentSong.songAudioUrl;
  audio.type = 'audio/mpeg';
  cardBody.appendChild(audio);
  const div = document.getElementById('root');
  div.appendChild(songDiv);


  //  const song = `<div class="card me-2 p-2 songCard" style="width: 18rem;">
  //   <img src="${currentSong.artworkUrl100}" class="card-img-top songImage" alt="...">
  //   <div class="card-body">
  //     <h5 class="card-title mt-2">${currentSong.trackName.slice(0, 30)}</h5>
  //     <audio controls class = "audioControls mt-2">
  //       <source src="${currentSong.previewUrl}"  type="audio/mpeg">
  //     </audio>
  //   </div>
  // </div>`;

  // const div = document.querySelector("#root");
  // div.innerHTML = div.innerHTML + song;
}


const signOutBtn = document.getElementById('signOutBtn');
signOutBtn.addEventListener('click', ()=>{
  signOut();
  

})

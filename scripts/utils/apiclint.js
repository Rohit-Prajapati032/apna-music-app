const getsongs = async (searchVal) => {
    // console.warn(searchVal);
    const songsUrl = `https://itunes.apple.com/search?term=${searchVal}&limit=56`;
    
    const response = await fetch(songsUrl);
    const object = await response.json();
    const songs = await object['results'];
    // console.log("songs", songs);
    return songs;//warap in promise
}
export default getsongs;
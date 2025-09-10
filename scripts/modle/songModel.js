class SongModel{
    constructor(songId, songName, songImgUrl, songAudioUrl){
        // object - instance of a class
        // this - keyword 
        // refer to the current calling object
        // instance member = Local Variable
        this.songId = songId,
        this.songName = songName,
        this.songAudioUrl = songAudioUrl,
        this.songImgUrl = songImgUrl
        this.isInPlayList = false
    }
}

export default SongModel;